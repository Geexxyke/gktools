import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  COUNTRY_CODES,
  ESIM_COUNTRY_SLUGS,
  GENDERS,
  NATIONALITY_IDS,
  createIdentityCore,
  type CountryCode,
  type Gender,
  type IdentityResult,
  type NationalityId,
} from "./identity-data";

const FACE_PAGE_URL = "https://thispersonnotexist.org/";
const PHONE_PAGE_URL = "https://esimplus.me/temporary-numbers";

const inputSchema = z.object({
  gender: z.enum(GENDERS),
  nationality: z.enum(NATIONALITY_IDS),
  country: z.enum(COUNTRY_CODES),
});

type AdatkaSuggestion = {
  postal_code?: string | null;
  settlement?: string | null;
  street?: string | null;
  house_number?: string | null;
  meta?: { match_level?: string | null } | null;
};

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

async function fetchHungarianAddress(query: string): Promise<{ address: string; verified: boolean }> {
  const apiKey = process.env["ADATKA_API_KEY"];
  const params = new URLSearchParams({ q: query, limit: "5" });
  const response = await fetch(`https://adatka.hu/suggest?${params}`, {
    headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : undefined,
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Hungarian address service unavailable");

  const payload = (await response.json()) as { suggestions?: AdatkaSuggestion[] };
  const match = (payload.suggestions ?? []).find(
    (item) =>
      (item.meta?.match_level === "house" || item.meta?.match_level === "house_exists") &&
      item.postal_code &&
      item.settlement &&
      item.street &&
      item.house_number,
  );
  if (!match) throw new Error("No house-level Hungarian address found");

  return {
    address: `${match.postal_code} ${match.settlement}, ${match.street} ${match.house_number}., Hungary`,
    verified: true,
  };
}

async function loadFaceIds(gender: Gender, race: string, age: string): Promise<string[]> {
  const response = await fetch("https://thispersonnotexist.org/load-faces", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: gender === "female" ? "F" : "M", age, race, emotion: "none" }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) return [];
  const payload = (await response.json()) as { fc?: unknown };
  return Array.isArray(payload.fc) ? payload.fc.filter((id): id is string => typeof id === "string") : [];
}

async function fetchFace(gender: Gender, race: string, age: string): Promise<string> {
  // Some filter combinations return no faces; widen the filters step by step.
  const attempts: Array<[string, string]> = [
    [race, age],
    ["none", age],
    ["none", "34-50"],
    ["none", "none"],
  ];
  let ids: string[] = [];
  for (const [r, a] of attempts) {
    ids = await loadFaceIds(gender, r, a);
    if (ids.length) break;
  }
  if (!ids.length) throw new Error("Face service returned no images");
  const imageId = ids[Math.floor(Math.random() * Math.min(ids.length, 8))];
  if (typeof imageId !== "string" || !/^[A-Za-z0-9_+\-]+={0,2}$/.test(imageId)) {
    throw new Error("Face service returned an invalid image");
  }

  const imageResponse = await fetch(`https://thispersonnotexist.org/downloadimage/${imageId}`, {
    signal: AbortSignal.timeout(20000),
  });
  if (!imageResponse.ok) throw new Error("Generated face could not be downloaded");
  const contentType = imageResponse.headers.get("content-type")?.split(";")[0] ?? "image/jpeg";
  if (!contentType.startsWith("image/")) throw new Error("Face service returned a non-image response");

  const bytes = new Uint8Array(await imageResponse.arrayBuffer());
  if (bytes.length === 0 || bytes.length > 8 * 1024 * 1024) throw new Error("Generated face has an invalid size");
  return `data:${contentType};base64,${bytesToBase64(bytes)}`;
}

async function fetchTemporaryPhone(country: CountryCode): Promise<{ phone: string | null; url: string }> {
  const slug = ESIM_COUNTRY_SLUGS[country];
  if (!slug) return { phone: null, url: PHONE_PAGE_URL };

  try {
    const response = await fetch(PHONE_PAGE_URL, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; GKTools/1.0)" },
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) return { phone: null, url: PHONE_PAGE_URL };
    const html = await response.text();
    const pattern = new RegExp(`/temporary-numbers/${slug}/(\\d+)`, "g");
    const numbers = new Set<string>();
    for (const match of html.matchAll(pattern)) {
      if (match[1]) numbers.add(match[1]);
    }
    const available = [...numbers];
    if (!available.length) return { phone: null, url: PHONE_PAGE_URL };
    const digits = available[Math.floor(Math.random() * available.length)]!;
    return { phone: `+${digits}`, url: `${PHONE_PAGE_URL}/${slug}/${digits}` };
  } catch {
    return { phone: null, url: PHONE_PAGE_URL };
  }
}

export const generateIdentity = createServerFn({ method: "POST" })
  .inputValidator(inputSchema)
  .handler(async ({ data }): Promise<IdentityResult> => {
    const core = createIdentityCore({
      gender: data.gender as Gender,
      nationality: data.nationality as NationalityId,
      country: data.country as CountryCode,
    });
    const notices: string[] = [];

    const [addressResult, faceResult, phoneResult] = await Promise.allSettled([
      core.addressQuery ? fetchHungarianAddress(core.addressQuery) : Promise.resolve(null),
      fetchFace(core.gender, core.faceRace, core.faceAgeRange),
      fetchTemporaryPhone(core.countryCode),
    ]);

    let address = core.address;
    let addressVerified = false;
    let addressSource = core.countryCode === "HU" ? "Adatka" : "Curated public street address";
    if (addressResult.status === "fulfilled" && addressResult.value) {
      address = addressResult.value.address;
      addressVerified = addressResult.value.verified;
    } else if (core.countryCode === "HU") {
      addressSource = "Adatka lookup unavailable; showing the requested address";
      notices.push("The Hungarian address could not be verified just now. Generate again to retry.");
    }

    const faceDataUrl = faceResult.status === "fulfilled" ? faceResult.value : null;
    if (!faceDataUrl) notices.push("The face service did not respond. Use its link below or generate again.");

    const phone = phoneResult.status === "fulfilled" ? phoneResult.value : { phone: null, url: PHONE_PAGE_URL };
    if (!phone.phone) notices.push("The temporary number list could not be loaded here; open it with Click here.");

    return {
      ...core,
      address,
      addressVerified,
      addressSource,
      phone: phone.phone,
      phoneUrl: phone.url,
      faceDataUrl,
      facePageUrl: FACE_PAGE_URL,
      notices,
    };
  });
