import { describe, expect, it } from "vitest";
import { validateContact } from "./validate";

const valid = { name: "Ana", email: "ana@mail.com", message: "I want to book a table." };

describe("validateContact", () => {
  it("returns no errors for valid data", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it("rejects a short or blank name", () => {
    expect(validateContact({ ...valid, name: "  " }).name).toBeDefined();
  });

  it("rejects an invalid email", () => {
    expect(validateContact({ ...valid, email: "ana@mail" }).email).toBeDefined();
  });

  it("rejects a short message", () => {
    expect(validateContact({ ...valid, message: "Hi" }).message).toBeDefined();
  });
});
