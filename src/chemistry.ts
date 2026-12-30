export type ElementSymbol = "C" | "H" | "N" | "O" | "F" | "P" | "S" | "Cl" | "Br" | "I";

export interface ExplicitAtom {
  element: ElementSymbol;
}

export interface Composition {
  formula: string;
  molarMass: number;
  counts: Partial<Record<ElementSymbol, number>>;
}

export const ATOMIC_MASSES: Record<ElementSymbol, number> = {
  C: 12.011,
  H: 1.008,
  N: 14.007,
  O: 15.999,
  F: 18.998,
  P: 30.974,
  S: 32.06,
  Cl: 35.45,
  Br: 79.904,
  I: 126.904
};

const hillOrder: ElementSymbol[] = ["C", "H", "Br", "Cl", "F", "I", "N", "O", "P", "S"];

export function calculateExplicitComposition(atoms: ExplicitAtom[]): Composition {
  const counts: Partial<Record<ElementSymbol, number>> = {};
  let molarMass = 0;

  for (const atom of atoms) {
    counts[atom.element] = (counts[atom.element] ?? 0) + 1;
    molarMass += ATOMIC_MASSES[atom.element];
  }

  const hasCarbon = (counts.C ?? 0) > 0;
  const order = hasCarbon
    ? hillOrder
    : [...hillOrder].filter((element) => element !== "C" && element !== "H").sort();

  const formula = order
    .filter((element) => (counts[element] ?? 0) > 0)
    .map((element) => {
      const count = counts[element] ?? 0;
      return count === 1 ? element : `${element}${count}`;
    })
    .join("");

  return {
    formula: formula || "—",
    molarMass: Number(molarMass.toFixed(3)),
    counts
  };
}
