export const GENDERS = ["female", "male"] as const;
export type Gender = (typeof GENDERS)[number];

export const NATIONALITY_IDS = [
  "hungarian",
  "american",
  "british",
  "canadian",
  "australian",
  "brazilian",
  "finnish",
  "dutch",
  "polish",
  "german",
] as const;
export type NationalityId = (typeof NATIONALITY_IDS)[number];

export const COUNTRY_CODES = [
  "HU",
  "US",
  "GB",
  "CA",
  "AU",
  "BR",
  "FI",
  "NL",
  "PL",
  "DE",
] as const;
export type CountryCode = (typeof COUNTRY_CODES)[number];

export const NATIONALITIES: Record<NationalityId, string> = {
  hungarian: "Hungarian",
  american: "American",
  british: "British",
  canadian: "Canadian",
  australian: "Australian",
  brazilian: "Brazilian",
  finnish: "Finnish",
  dutch: "Dutch",
  polish: "Polish",
  german: "German",
};

export const COUNTRIES: Record<CountryCode, string> = {
  HU: "Hungary",
  US: "United States",
  GB: "United Kingdom",
  CA: "Canada",
  AU: "Australia",
  BR: "Brazil",
  FI: "Finland",
  NL: "Netherlands",
  PL: "Poland",
  DE: "Germany",
};

export const ESIM_COUNTRY_SLUGS: Partial<Record<CountryCode, string>> = {
  US: "united-states",
  GB: "united-kingdom",
  CA: "canada",
  AU: "australia",
  BR: "brazil",
  FI: "finland",
  NL: "netherlands",
  PL: "poland",
};

type NameSet = {
  given: Record<Gender, string[]>;
  family: string[] | Record<Gender, string[]>;
};

const NAMES: Record<NationalityId, NameSet> = {
  hungarian: {
    given: {
      female: ["Mária", "Erzsébet", "Ilona", "Anna", "Katalin", "Éva", "Zsuzsanna", "Judit", "Ágnes", "Andrea", "Krisztina", "Viktória"],
      male: ["László", "István", "József", "János", "Zoltán", "Ferenc", "Péter", "Sándor", "Gábor", "Attila", "Tamás", "György"],
    },
    family: ["Nagy", "Kovács", "Tóth", "Szabó", "Horváth", "Varga", "Kiss", "Molnár", "Németh", "Farkas", "Balogh", "Papp"],
  },
  american: {
    given: {
      female: ["Mary", "Patricia", "Jennifer", "Linda", "Elizabeth", "Barbara", "Susan", "Jessica", "Sarah", "Emily", "Ashley", "Amanda"],
      male: ["James", "John", "Robert", "Michael", "William", "David", "Richard", "Joseph", "Thomas", "Charles", "Daniel", "Matthew"],
    },
    family: ["Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Wilson", "Anderson", "Taylor", "Moore", "Martin"],
  },
  british: {
    given: {
      female: ["Olivia", "Amelia", "Isla", "Ava", "Emily", "Poppy", "Isabella", "Jessica", "Lily", "Sophie", "Grace", "Evie"],
      male: ["Oliver", "George", "Harry", "Jack", "Jacob", "Charlie", "Thomas", "Oscar", "William", "James", "Henry", "Alfie"],
    },
    family: ["Smith", "Jones", "Taylor", "Brown", "Williams", "Wilson", "Johnson", "Davies", "Robinson", "Wright", "Thompson", "Evans"],
  },
  canadian: {
    given: {
      female: ["Olivia", "Emma", "Charlotte", "Amelia", "Ava", "Sophia", "Mia", "Isabella", "Evelyn", "Harper", "Chloe", "Lily"],
      male: ["Liam", "Noah", "William", "Oliver", "Lucas", "Benjamin", "Ethan", "Jacob", "Logan", "Jack", "Owen", "Henry"],
    },
    family: ["Smith", "Tremblay", "Brown", "Roy", "Wilson", "Gagnon", "Johnson", "MacDonald", "Taylor", "Martin", "Lee", "Campbell"],
  },
  australian: {
    given: {
      female: ["Charlotte", "Olivia", "Amelia", "Isla", "Ava", "Mia", "Grace", "Willow", "Matilda", "Harper", "Evie", "Sophie"],
      male: ["Oliver", "Noah", "Jack", "William", "Leo", "Lucas", "Henry", "Thomas", "Charlie", "Alexander", "James", "Harrison"],
    },
    family: ["Smith", "Jones", "Williams", "Brown", "Wilson", "Taylor", "Nguyen", "Martin", "White", "Anderson", "Thompson", "Walker"],
  },
  brazilian: {
    given: {
      female: ["Helena", "Alice", "Laura", "Valentina", "Heloísa", "Maria", "Sophia", "Isabella", "Manuela", "Júlia", "Luiza", "Cecília"],
      male: ["Miguel", "Arthur", "Heitor", "Theo", "Davi", "Gabriel", "Bernardo", "Samuel", "João", "Pedro", "Lucas", "Rafael"],
    },
    family: ["Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", "Pereira", "Lima", "Gomes", "Costa", "Ribeiro"],
  },
  finnish: {
    given: {
      female: ["Maria", "Helena", "Anneli", "Kaarina", "Marjatta", "Johanna", "Liisa", "Sofia", "Aino", "Anna", "Pirkko", "Tuula"],
      male: ["Juhani", "Olavi", "Tapani", "Kalevi", "Tapio", "Matti", "Mikael", "Ilmari", "Johannes", "Onni", "Eino", "Väinö"],
    },
    family: ["Korhonen", "Virtanen", "Mäkinen", "Nieminen", "Mäkelä", "Hämäläinen", "Laine", "Heikkinen", "Koskinen", "Järvinen", "Lehtonen", "Lehtinen"],
  },
  dutch: {
    given: {
      female: ["Emma", "Julia", "Mila", "Tess", "Sophie", "Zoë", "Sara", "Nora", "Yara", "Eva", "Lotte", "Olivia"],
      male: ["Daan", "Sem", "Lucas", "Milan", "Levi", "Luuk", "Bram", "Finn", "Noah", "James", "Mees", "Teun"],
    },
    family: ["de Jong", "Jansen", "de Vries", "van den Berg", "van Dijk", "Bakker", "Visser", "Smit", "Meijer", "de Boer", "Mulder", "de Groot"],
  },
  polish: {
    given: {
      female: ["Zuzanna", "Julia", "Zofia", "Hanna", "Maja", "Lena", "Alicja", "Maria", "Oliwia", "Amelia", "Wiktoria", "Anna"],
      male: ["Jakub", "Jan", "Antoni", "Aleksander", "Franciszek", "Filip", "Szymon", "Mikołaj", "Wojciech", "Adam", "Stanisław", "Piotr"],
    },
    family: {
      female: ["Nowacka", "Kowalska", "Wiśniewska", "Wójcik", "Kowalczyk", "Kamińska", "Lewandowska", "Zielińska", "Szymańska", "Woźniak", "Dąbrowska", "Kozłowska"],
      male: ["Nowacki", "Kowalski", "Wiśniewski", "Wójcik", "Kowalczyk", "Kamiński", "Lewandowski", "Zieliński", "Szymański", "Woźniak", "Dąbrowski", "Kozłowski"],
    },
  },
  german: {
    given: {
      female: ["Emilia", "Mia", "Emma", "Sophia", "Hannah", "Lina", "Mila", "Ella", "Clara", "Marie", "Lea", "Charlotte"],
      male: ["Paul", "Emil", "Maximilian", "Felix", "Leon", "Lukas", "Jonas", "Elias", "Ben", "Finn", "Henry", "Jakob"],
    },
    family: ["Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Schulz", "Hoffmann", "Schäfer", "Koch"],
  },
};

export const HUNGARIAN_ADDRESS_QUERIES = [
  "Szeged Tisza Lajos körút 2",
  "Budapest Hegedűs Gyula utca 4",
  "Debrecen Piac utca 20",
  "Győr Baross Gábor út 12",
  "Pécs Király utca 5",
  "Miskolc Széchenyi István utca 10",
  "Kecskemét Kossuth tér 1",
  "Nyíregyháza Kossuth tér 1",
  "Székesfehérvár Ady Endre utca 4",
  "Szombathely Fő tér 1",
];

const INTERNATIONAL_ADDRESSES: Record<Exclude<CountryCode, "HU">, string[]> = {
  US: [
    "15 Central Park West, New York, NY 10023, United States",
    "220 Central Park South, New York, NY 10019, United States",
    "301 Mission Street, San Francisco, CA 94105, United States",
    "900 North Michigan Avenue, Chicago, IL 60611, United States",
  ],
  GB: [
    "1 St George Wharf, London SW8 2DU, United Kingdom",
    "1 West India Quay, London E14 4ED, United Kingdom",
    "1 Deansgate, Manchester M3 1AZ, United Kingdom",
    "221B Baker Street, London NW1 6XE, United Kingdom",
  ],
  CA: [
    "1 King Street West, Toronto, ON M5H 1A1, Canada",
    "101 Charles Street East, Toronto, ON M4Y 0A9, Canada",
    "1121 Bay Street, Toronto, ON M5S 3L9, Canada",
    "1288 West Georgia Street, Vancouver, BC V6E 4R3, Canada",
  ],
  AU: [
    "221 Miller Street, North Sydney NSW 2060, Australia",
    "1 Queensbridge Square, Southbank VIC 3006, Australia",
    "8 Franklin Street, Melbourne VIC 3000, Australia",
    "1 Macquarie Street, Sydney NSW 2000, Australia",
  ],
  BR: [
    "Avenida Paulista, 1578 - Bela Vista, São Paulo - SP, 01310-200, Brazil",
    "Rua Oscar Freire, 379 - Jardins, São Paulo - SP, 01426-001, Brazil",
    "Avenida Atlântica, 1702 - Copacabana, Rio de Janeiro - RJ, 22021-001, Brazil",
    "Avenida Presidente Vargas, 1 - Centro, Rio de Janeiro - RJ, 20071-003, Brazil",
  ],
  FI: [
    "Mannerheimintie 10, 00100 Helsinki, Finland",
    "Aleksanterinkatu 9, 00100 Helsinki, Finland",
    "Keskuskatu 1, 00100 Helsinki, Finland",
    "Yliopistonkatu 20, 20100 Turku, Finland",
  ],
  NL: [
    "Dam 1, 1012 JS Amsterdam, Netherlands",
    "Kalverstraat 1, 1012 NX Amsterdam, Netherlands",
    "Coolsingel 1, 3011 AA Rotterdam, Netherlands",
    "Lange Voorhout 1, 2514 EA The Hague, Netherlands",
  ],
  PL: [
    "Krakowskie Przedmieście 1, 00-333 Warszawa, Poland",
    "Nowy Świat 1, 00-496 Warszawa, Poland",
    "Floriańska 1, 31-019 Kraków, Poland",
    "Rynek 1, 50-101 Wrocław, Poland",
  ],
  DE: [
    "Unter den Linden 1, 10117 Berlin, Germany",
    "Kurfürstendamm 1, 10719 Berlin, Germany",
    "Maximilianstraße 1, 80539 München, Germany",
    "Mönckebergstraße 1, 20095 Hamburg, Germany",
  ],
};

export type FaceAgeRange = "1-21" | "21-35" | "34-50" | "49-100";

export type IdentityCore = {
  fullName: string;
  gender: Gender;
  nationalityId: NationalityId;
  nationality: string;
  countryCode: CountryCode;
  country: string;
  birthDate: string;
  birthDateIso: string;
  age: number;
  address: string;
  addressQuery: string | null;
  faceAgeRange: FaceAgeRange;
  faceRace: string;
};

export type IdentityResult = IdentityCore & {
  phone: string | null;
  phoneUrl: string;
  faceDataUrl: string | null;
  facePageUrl: string;
  addressVerified: boolean;
  addressSource: string;
  notices: string[];
};

function pick<T>(items: readonly T[], random: () => number): T {
  return items[Math.min(items.length - 1, Math.floor(random() * items.length))]!;
}

function ageOn(date: Date, now: Date): number {
  let age = now.getUTCFullYear() - date.getUTCFullYear();
  const beforeBirthday =
    now.getUTCMonth() < date.getUTCMonth() ||
    (now.getUTCMonth() === date.getUTCMonth() && now.getUTCDate() < date.getUTCDate());
  if (beforeBirthday) age -= 1;
  return age;
}

export function createIdentityCore(
  input: { gender: Gender; nationality: NationalityId; country: CountryCode },
  random: () => number = Math.random,
  now: Date = new Date(),
): IdentityCore {
  const names = NAMES[input.nationality];
  const given = pick(names.given[input.gender], random);
  const familyList = Array.isArray(names.family) ? names.family : names.family[input.gender];
  const family = pick(familyList, random);
  const fullName = input.nationality === "hungarian" ? `${family} ${given}` : `${given} ${family}`;

  const age = 18 + Math.floor(random() * 58);
  const year = now.getUTCFullYear() - age;
  const month = Math.floor(random() * 12);
  const day = 1 + Math.floor(random() * 28);
  const requestedBirthTime = Date.UTC(year, month, day);
  const birth = new Date(requestedBirthTime > now.getTime() ? Date.UTC(year - 1, month, day) : requestedBirthTime);
  const actualAge = ageOn(birth, now);
  const birthDateIso = birth.toISOString().slice(0, 10);
  const birthDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(birth);

  const addressQuery = input.country === "HU" ? pick(HUNGARIAN_ADDRESS_QUERIES, random) : null;
  const address = addressQuery
    ? `${addressQuery}, Hungary`
    : pick(INTERNATIONAL_ADDRESSES[input.country as Exclude<CountryCode, "HU">], random);

  const faceAgeRange: FaceAgeRange =
    actualAge <= 21 ? "1-21" : actualAge <= 35 ? "21-35" : actualAge <= 50 ? "34-50" : "49-100";

  return {
    fullName,
    gender: input.gender,
    nationalityId: input.nationality,
    nationality: NATIONALITIES[input.nationality],
    countryCode: input.country,
    country: COUNTRIES[input.country],
    birthDate,
    birthDateIso,
    age: actualAge,
    address,
    addressQuery,
    faceAgeRange,
    faceRace: input.nationality === "brazilian" ? "latino hispanic" : "white",
  };
}
