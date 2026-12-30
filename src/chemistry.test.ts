import { describe, expect, it } from "vitest";
import { calculateExplicitComposition } from "./chemistry";

describe("explicit atom composition", () => {
  it("calculates the formula and mass of explicitly represented water", () => {
    const result = calculateExplicitComposition([
      { element: "H" },
      { element: "H" },
      { element: "O" }
    ]);
    expect(result.formula).toBe("H2O");
    expect(result.molarMass).toBe(18.015);
  });

  it("uses Hill ordering when carbon is present", () => {
    const result = calculateExplicitComposition([
      { element: "O" },
      { element: "C" },
      { element: "H" },
      { element: "H" },
      { element: "H" },
      { element: "H" }
    ]);
    expect(result.formula).toBe("CH4O");
    expect(result.molarMass).toBe(32.042);
  });

  it("returns an empty composition for an empty drawing", () => {
    const result = calculateExplicitComposition([]);
    expect(result.formula).toBe("—");
    expect(result.molarMass).toBe(0);
  });
});
