import { useRef, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  BadgeCheck,
  Check,
  Clipboard,
  Copy,
  Download,
  ExternalLink,
  IdCard,
  Loader2,
  MapPin,
  Phone,
  RefreshCw,
  Sparkles,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { generateIdentity } from "@/lib/identity.functions";
import {
  COUNTRIES,
  COUNTRY_CODES,
  NATIONALITIES,
  NATIONALITY_IDS,
  type CountryCode,
  type Gender,
  type IdentityResult,
  type NationalityId,
} from "@/lib/identity-data";

async function writeClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Copy failed");
}

function identityAsText(identity: IdentityResult): string {
  return [
    `Full name: ${identity.fullName}`,
    `Gender: ${identity.gender === "female" ? "Female" : "Male"}`,
    `Nationality: ${identity.nationality}`,
    `Country: ${identity.country}`,
    `Date of birth: ${identity.birthDate} (${identity.age} years old)`,
    `Address: ${identity.address}`,
    `Temporary phone: ${identity.phone ?? `Not available — ${identity.phoneUrl}`}`,
  ].join("\n");
}

export function IdentityGenerator() {
  const generate = useServerFn(generateIdentity);
  const requestId = useRef(0);
  const [gender, setGender] = useState<Gender>("female");
  const [nationality, setNationality] = useState<NationalityId>("hungarian");
  const [country, setCountry] = useState<CountryCode>("HU");
  const [identity, setIdentity] = useState<IdentityResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const runGeneration = async () => {
    const id = ++requestId.current;
    setBusy(true);
    setError(null);
    try {
      const result = await generate({ data: { gender, nationality, country } });
      if (requestId.current === id) setIdentity(result);
    } catch {
      if (requestId.current === id) setError("The profile could not be generated. Check your connection and try again.");
    } finally {
      if (requestId.current === id) setBusy(false);
    }
  };

  const copy = async (key: string, value: string) => {
    try {
      await writeClipboard(value);
      setCopied(key);
      window.setTimeout(() => setCopied((current) => (current === key ? null : current)), 1600);
      setError(null);
    } catch {
      setError("Clipboard access was blocked by your browser. Select the text and copy it manually.");
    }
  };

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-border bg-card/50 p-4 sm:p-5" aria-labelledby="identity-options">
        <div className="flex items-center gap-2 mb-4">
          <IdCard className="size-4 text-primary" />
          <h2 id="identity-options" className="text-sm font-semibold">Profile options</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <fieldset className="min-w-0">
            <legend className="mono-label mb-2">Gender</legend>
            <div className="grid grid-cols-2 gap-2">
              {(["female", "male"] as const).map((option) => (
                <Button
                  key={option}
                  type="button"
                  variant="plain"
                  size="natural"
                  aria-pressed={gender === option}
                  onClick={() => setGender(option)}
                  className={`inline-flex items-center justify-center gap-2 min-h-11 rounded-md border px-3 text-sm font-semibold transition ${
                    gender === option
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background/50 hover:bg-card"
                  }`}
                >
                  <UserRound className="size-4" /> {option === "female" ? "Female" : "Male"}
                </Button>
              ))}
            </div>
          </fieldset>

          <label className="block min-w-0">
            <span className="mono-label block mb-2">Nationality</span>
            <select
              value={nationality}
              onChange={(event) => setNationality(event.target.value as NationalityId)}
              className="h-11 w-full min-w-0 rounded-md border border-border bg-background/60 px-3 text-base sm:text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
            >
              {NATIONALITY_IDS.map((id) => <option key={id} value={id}>{NATIONALITIES[id]}</option>)}
            </select>
          </label>

          <label className="block min-w-0">
            <span className="mono-label block mb-2">Country of address</span>
            <select
              value={country}
              onChange={(event) => setCountry(event.target.value as CountryCode)}
              className="h-11 w-full min-w-0 rounded-md border border-border bg-background/60 px-3 text-base sm:text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
            >
              {COUNTRY_CODES.map((code) => <option key={code} value={code}>{COUNTRIES[code]}</option>)}
            </select>
          </label>
        </div>
        <Button
          type="button"
          onClick={() => void runGeneration()}
          disabled={busy}
          className="mt-5 w-full sm:w-auto min-h-11 px-6"
        >
          {busy ? <Loader2 className="animate-spin" /> : identity ? <RefreshCw /> : <Sparkles />}
          {busy ? "Generating profile…" : identity ? "Generate another" : "Generate"}
        </Button>
      </section>

      {error && (
        <p role="alert" className="text-sm text-destructive rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2">
          {error}
        </p>
      )}

      {!identity && !busy && (
        <div className="rounded-lg border border-dashed border-border bg-card/25 px-5 py-12 text-center">
          <IdCard className="size-8 text-primary mx-auto" />
          <h2 className="text-lg font-semibold mt-4">Your synthetic profile will appear here</h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg mx-auto leading-relaxed">
            Choose a gender, nationality and country, then select Generate. No real person is represented by the generated profile.
          </p>
        </div>
      )}

      {busy && (
        <div role="status" className="rounded-lg border border-border bg-card/40 px-5 py-12 text-center">
          <Loader2 className="size-7 text-primary animate-spin mx-auto" />
          <p className="text-sm font-semibold mt-4">Building the profile</p>
          <p className="text-xs text-muted-foreground mt-1.5">Requesting the address and a matching AI-generated face…</p>
        </div>
      )}

      {identity && !busy && (
        <article className="overflow-hidden rounded-xl border border-border bg-card/55 shadow-glow" aria-label="Generated synthetic identity">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background/35 px-4 sm:px-5 py-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="grid place-items-center size-10 rounded-md border border-primary/40 bg-primary/10 shrink-0">
                <IdCard className="size-5 text-primary" />
              </span>
              <div className="min-w-0">
                <p className="mono-label">Synthetic profile</p>
                <h2 className="text-lg font-bold truncate">{identity.fullName}</h2>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => void copy("all", identityAsText(identity))}
              className="min-h-10"
            >
              {copied === "all" ? <Check /> : <Clipboard />}
              {copied === "all" ? "All copied" : "Copy all data"}
            </Button>
          </header>

          <div className="grid gap-6 p-4 sm:p-5 md:grid-cols-[240px_minmax(0,1fr)]">
            <div className="min-w-0">
              {identity.faceDataUrl ? (
                <>
                  <img
                    src={identity.faceDataUrl}
                    alt={`AI-generated ${identity.gender} face for a fictional profile`}
                    className="block w-full aspect-square rounded-lg border border-border object-cover bg-background"
                  />
                  <a
                    href={identity.faceDataUrl}
                    download={`${identity.fullName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-face.jpg`}
                    className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                  >
                    <Download className="size-4" /> Download face
                  </a>
                  <p className="text-[11px] text-muted-foreground text-center mt-2 leading-relaxed">
                    You can also right-click or touch and hold the image to save it.
                  </p>
                </>
              ) : (
                <div className="grid aspect-square place-items-center rounded-lg border border-dashed border-border bg-background/40 p-5 text-center">
                  <div>
                    <UserRound className="size-8 text-muted-foreground mx-auto" />
                    <p className="text-sm font-semibold mt-3">Face unavailable</p>
                    <a href={identity.facePageUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-primary mt-2 underline underline-offset-4">
                      Open face generator <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </div>
              )}
              <a href={identity.facePageUrl} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-start gap-1.5 text-[11px] text-muted-foreground hover:text-foreground transition">
                <ExternalLink className="size-3.5 shrink-0 mt-0.5" /> Face: thispersonnotexist.org
              </a>
            </div>

            <div className="min-w-0">
              <div className="grid gap-3 sm:grid-cols-2">
                <DataField label="Full name" value={identity.fullName} copied={copied === "name"} onCopy={() => void copy("name", identity.fullName)} />
                <DataField label="Gender" value={identity.gender === "female" ? "Female" : "Male"} copied={copied === "gender"} onCopy={() => void copy("gender", identity.gender)} />
                <DataField label="Nationality" value={identity.nationality} copied={copied === "nationality"} onCopy={() => void copy("nationality", identity.nationality)} />
                <DataField label="Country" value={identity.country} copied={copied === "country"} onCopy={() => void copy("country", identity.country)} />
                <DataField label="Date of birth" value={`${identity.birthDate} · ${identity.age} years`} copied={copied === "birth"} onCopy={() => void copy("birth", identity.birthDate)} />
                <DataField
                  label="Temporary phone"
                  value={identity.phone ?? "Not available for this country"}
                  copied={copied === "phone"}
                  onCopy={identity.phone ? () => void copy("phone", identity.phone!) : undefined}
                  icon={<Phone className="size-3.5" />}
                >
                  {!identity.phone && (
                    <a href={identity.phoneUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-primary underline underline-offset-4 mt-1.5">
                      Click here <ExternalLink className="size-3.5" />
                    </a>
                  )}
                </DataField>
                <div className="sm:col-span-2">
                  <DataField
                    label="Address"
                    value={identity.address}
                    copied={copied === "address"}
                    onCopy={() => void copy("address", identity.address)}
                    icon={<MapPin className="size-3.5" />}
                  >
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      {identity.addressVerified && <BadgeCheck className="size-3.5 text-success" />}
                      {identity.addressSource}{identity.addressVerified ? " · house-level match" : ""}
                    </span>
                  </DataField>
                </div>
              </div>

              <div className="mt-4 rounded-md border border-border bg-background/35 p-3 text-xs text-muted-foreground leading-relaxed">
                <p><span className="font-semibold text-foreground">Fictional profile.</span> The name and birth date are randomized; the AI face does not depict a real person. This is not an official identity document.</p>
                {identity.notices.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {identity.notices.map((notice) => <li key={notice}>• {notice}</li>)}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}

function DataField({
  label,
  value,
  copied,
  onCopy,
  icon,
  children,
}: {
  label: string;
  value: string;
  copied: boolean;
  onCopy?: () => void;
  icon?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-background/45 p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="mono-label inline-flex items-center gap-1.5">{icon}{label}</p>
          <p className="text-sm font-medium mt-2 break-words leading-relaxed">{value}</p>
        </div>
        {onCopy && (
          <Button type="button" variant="ghost" size="icon" onClick={onCopy} aria-label={`Copy ${label.toLowerCase()}`} className="size-9 shrink-0">
            {copied ? <Check className="text-success" /> : <Copy />}
          </Button>
        )}
      </div>
      {children}
    </div>
  );
}
