import { describe, expect, it } from "vitest";
import { getModuleById, modules } from "./modules";

describe("KONDOCHEM module catalogue", () => {
  it("contains unique module identifiers", () => {
    const ids = modules.map((module) => module.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("exposes the initial DRAW workspace", () => {
    expect(getModuleById("draw")?.name).toBe("DRAW");
  });

  it("does not mark future modules as implemented", () => {
    expect(getModuleById("spectra")?.status).toBe("planned");
    expect(getModuleById("analytics")?.status).toBe("planned");
  });
});