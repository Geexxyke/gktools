import { describe, expect, it } from "vitest";

import { createIdentityCore } from "./identity-data";

const now = new Date("2026-12-07T12:00:00.000Z");

describe("createIdentityCore", () => {
  it("keeps the selected female gender, Hungarian nationality and Hungarian address source", () => {
    const result = createIdentityCore(
      { gender: "female", nationality: "hungarian", country: "HU" },
      () => 0,
      now,
    );

    expect(result.gender).toBe("female");
    expect(result.nationality).toBe("Hungarian");
    expect(result.country).toBe("Hungary");
    expect(result.fullName).toBe("Nagy Mária");
    expect(result.addressQuery).toBe("Szeged Tisza Lajos körút 2");
  });

  it("uses gender-correct Polish surnames", () => {
    const female = createIdentityCore(
      { gender: "female", nationality: "polish", country: "PL" },
      () => 0,
      now,
    );
    const male = createIdentityCore(
      { gender: "male", nationality: "polish", country: "PL" },
      () => 0,
      now,
    );

    expect(female.fullName).toBe("Zuzanna Nowacka");
    expect(male.fullName).toBe("Jakub Nowacki");
  });

  it("creates an adult birth date and a matching face age range", () => {
    const result = createIdentityCore(
      { gender: "male", nationality: "german", country: "DE" },
      () => 0,
      now,
    );

    expect(result.birthDateIso).toBe("2005-01-01");
    expect(result.age).toBe(21);
    expect(result.faceAgeRange).toBe("21-35");
  });
});
