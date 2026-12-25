import { describe, expect, it } from "vitest";

import {
  AUDIT_SUGGESTION_LIMIT,
  collectSuggestions,
  type SuggestionSource,
} from "./audit-suggestions";

function rows(entries: Array<[string, string | null]>): SuggestionSource[] {
  return entries.map(([entityRef, actor]) => ({ entityRef, actor }));
}

describe("collectSuggestions", () => {
  it("returns nothing for an empty trail", () => {
    expect(collectSuggestions([])).toEqual({ references: [], actors: [] });
  });

  it("keeps the most recent order", () => {
    const result = collectSuggestions(
      rows([
        ["PT-9001", "owner"],
        ["PT-4821", "nurse.ahmed"],
      ]),
    );

    expect(result.references).toEqual(["PT-9001", "PT-4821"]);
    expect(result.actors).toEqual(["owner", "nurse.ahmed"]);
  });

  it("de-duplicates", () => {
    const result = collectSuggestions(
      rows([
        ["PT-4821", "owner"],
        ["PT-4821", "owner"],
        ["PT-4821", "nurse.ahmed"],
      ]),
    );

    expect(result.references).toEqual(["PT-4821"]);
    expect(result.actors).toEqual(["owner", "nurse.ahmed"]);
  });

  it("drops blank and whitespace-only values", () => {
    const result = collectSuggestions(
      rows([
        ["   ", "  "],
        ["PT-4821", null],
        ["PT-1002", ""],
      ]),
    );

    expect(result.references).toEqual(["PT-4821", "PT-1002"]);
    expect(result.actors).toEqual([]);
  });

  it("caps each list", () => {
    const many = Array.from({ length: 200 }, (_, index) => [`PT-${index}`, `user${index}`] as [
      string,
      string,
    ]);

    const result = collectSuggestions(rows(many));

    expect(result.references).toHaveLength(AUDIT_SUGGESTION_LIMIT);
    expect(result.actors).toHaveLength(AUDIT_SUGGESTION_LIMIT);
  });

  it("caps references independently of actors", () => {
    const result = collectSuggestions(rows([["PT-1", "owner"]]));

    expect(result.references).toEqual(["PT-1"]);
    expect(result.actors).toEqual(["owner"]);
  });
});
