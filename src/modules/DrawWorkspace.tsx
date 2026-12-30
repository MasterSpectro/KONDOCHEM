import { useEffect, useRef, useState, type MouseEvent } from "react";
import { calculateExplicitComposition, type ElementSymbol } from "../chemistry";

interface Atom {
  id: string;
  element: ElementSymbol;
  x: number;
  y: number;
}

interface Bond {
  id: string;
  from: string;
  to: string;
  order: 1 | 2 | 3;
}

interface DrawDocument {
  schemaVersion: 1;
  atoms: Atom[];
  bonds: Bond[];
}

const elements: ElementSymbol[] = ["C", "N", "O", "S", "P", "F", "Cl", "Br", "I", "H"];
const storageKey = "kondochem.draw.document.v1";
const canvasWidth = 900;
const canvasHeight = 540;

function makeId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `atom-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function DrawWorkspace() {
  const [atoms, setAtoms] = useState<Atom[]>([]);
  const [bonds, setBonds] = useState<Bond[]>([]);
  const [element, setElement] = useState<ElementSymbol>("C");
  const [bondOrder, setBondOrder] = useState<1 | 2 | 3>(1);
  const [mode, setMode] = useState<"atom" | "bond">("atom");
  const [selectedAtom, setSelectedAtom] = useState<string | null>(null);
  const [message, setMessage] = useState("Choisissez un élément puis cliquez dans la zone de dessin.");
  const fileInput = useRef<HTMLInputElement>(null);
  const composition = calculateExplicitComposition(atoms);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (!saved) return;
      const parsed = JSON.parse(saved) as DrawDocument;
      if (parsed.schemaVersion === 1 && Array.isArray(parsed.atoms) && Array.isArray(parsed.bonds)) {
        setAtoms(parsed.atoms);
        setBonds(parsed.bonds);
        setMessage("Projet local restauré.");
      }
    } catch {
      setMessage("Le brouillon local n'a pas pu être lu.");
    }
  }, []);

  const saveLocally = () => {
    const document: DrawDocument = { schemaVersion: 1, atoms, bonds };
    localStorage.setItem(storageKey, JSON.stringify(document));
    setMessage("Projet enregistré sur cet appareil.");
  };

  const exportJson = () => {
    const document: DrawDocument = { schemaVersion: 1, atoms, bonds };
    const blob = new Blob([JSON.stringify(document, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = window.document.createElement("a");
    anchor.href = url;
    anchor.download = "kondochem-structure.json";
    anchor.click();
    URL.revokeObjectURL(url);
    setMessage("Fichier JSON exporté.");
  };

  const importJson = async (file?: File) => {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as DrawDocument;
      if (parsed.schemaVersion !== 1 || !Array.isArray(parsed.atoms) || !Array.isArray(parsed.bonds)) {
        throw new Error("Format de projet non reconnu.");
      }
      const atomIds = new Set(parsed.atoms.map((atom) => atom.id));
      if (parsed.atoms.some((atom) => !elements.includes(atom.element) || !Number.isFinite(atom.x) || !Number.isFinite(atom.y))) {
        throw new Error("Le fichier contient un atome invalide.");
      }
      if (parsed.bonds.some((bond) => !atomIds.has(bond.from) || !atomIds.has(bond.to) || ![1, 2, 3].includes(bond.order))) {
        throw new Error("Le fichier contient une liaison invalide.");
      }
      setAtoms(parsed.atoms);
      setBonds(parsed.bonds);
      setSelectedAtom(null);
      setMessage("Projet importé. Vérifiez les données avant utilisation.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Import impossible.");
    } finally {
      if (fileInput.current) fileInput.current.value = "";
    }
  };

  const addAtomAt = (event: MouseEvent<SVGRectElement>) => {
    if (mode !== "atom") return;
    const rect = event.currentTarget.ownerSVGElement?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(32, Math.min(canvasWidth - 32, ((event.clientX - rect.left) / rect.width) * canvasWidth));
    const y = Math.max(32, Math.min(canvasHeight - 32, ((event.clientY - rect.top) / rect.height) * canvasHeight));
    const atom: Atom = { id: makeId(), element, x, y };
    setAtoms((current) => [...current, atom]);
    setSelectedAtom(atom.id);
    setMessage(`Atome ${element} ajouté. Les hydrogènes ne sont pas générés automatiquement.`);
  };

  const handleAtomClick = (atomId: string) => {
    if (mode === "atom") {
      setSelectedAtom(atomId);
      return;
    }
    if (!selectedAtom) {
      setSelectedAtom(atomId);
      setMessage("Sélectionnez un second atome pour créer la liaison.");
      return;
    }
    if (selectedAtom === atomId) {
      setSelectedAtom(null);
      return;
    }
    const exists = bonds.some((bond) =>
      (bond.from === selectedAtom && bond.to === atomId) ||
      (bond.from === atomId && bond.to === selectedAtom)
    );
    if (exists) {
      setMessage("Une liaison existe déjà entre ces deux atomes.");
      setSelectedAtom(null);
      return;
    }
    setBonds((current) => [...current, { id: makeId(), from: selectedAtom, to: atomId, order: bondOrder }]);
    setSelectedAtom(null);
    setMessage(`Liaison d'ordre ${bondOrder} créée.`);
  };

  const deleteSelected = () => {
    if (!selectedAtom) return;
    setAtoms((current) => current.filter((atom) => atom.id !== selectedAtom));
    setBonds((current) => current.filter((bond) => bond.from !== selectedAtom && bond.to !== selectedAtom));
    setSelectedAtom(null);
    setMessage("Atome et liaisons associées supprimés.");
  };

  const clearCanvas = () => {
    setAtoms([]);
    setBonds([]);
    setSelectedAtom(null);
    setMessage("Zone de dessin réinitialisée.");
  };

  const atomById = (id: string) => atoms.find((atom) => atom.id === id);

  return (
    <div className="draw-workspace">
      <div className="draw-toolbar">
        <div className="draw-tool-group">
          <span className="draw-tool-label">ÉLÉMENT</span>
          <div className="element-picker">
            {elements.map((item) => (
              <button key={item} className={element === item ? "element-button selected" : "element-button"} onClick={() => { setElement(item); setMode("atom"); }}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="draw-tool-group">
          <span className="draw-tool-label">LIAISON</span>
          <div className="bond-picker">
            {([1, 2, 3] as const).map((order) => (
              <button key={order} className={bondOrder === order ? "bond-button selected" : "bond-button"} onClick={() => { setBondOrder(order); setMode("bond"); }}>
                {order === 1 ? "—" : order === 2 ? "=" : "≡"}
              </button>
            ))}
          </div>
        </div>
        <div className="draw-actions">
          <button className="draw-action" onClick={saveLocally}>Enregistrer</button>
          <button className="draw-action" onClick={exportJson}>Exporter JSON</button>
          <button className="draw-action" onClick={() => fileInput.current?.click()}>Importer</button>
          <input ref={fileInput} className="visually-hidden" type="file" accept="application/json,.json" onChange={(event) => void importJson(event.target.files?.[0])} />
          <button className="draw-action danger" onClick={deleteSelected} disabled={!selectedAtom}>Supprimer</button>
          <button className="draw-action danger" onClick={clearCanvas} disabled={atoms.length === 0}>Effacer</button>
        </div>
      </div>

      <div className="draw-mode-row">
        <button className={mode === "atom" ? "mode-chip active" : "mode-chip"} onClick={() => { setMode("atom"); setSelectedAtom(null); }}>Placer des atomes</button>
        <button className={mode === "bond" ? "mode-chip active" : "mode-chip"} onClick={() => { setMode("bond"); setSelectedAtom(null); }}>Relier deux atomes</button>
        <span>{mode === "atom" ? `Placement : ${element}` : `Liaison : ordre ${bondOrder}`}</span>
      </div>

      <div className="draw-canvas-wrap">
        <svg className="draw-canvas" viewBox={`0 0 ${canvasWidth} ${canvasHeight}`} role="img" aria-label="Zone de dessin moléculaire 2D">
          <defs>
            <pattern id="draw-grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#294047" />
            </pattern>
          </defs>
          <rect width={canvasWidth} height={canvasHeight} fill="#101b24" />
          <rect width={canvasWidth} height={canvasHeight} fill="url(#draw-grid)" onClick={addAtomAt} />
          {bonds.map((bond) => {
            const from = atomById(bond.from);
            const to = atomById(bond.to);
            if (!from || !to) return null;
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const length = Math.hypot(dx, dy) || 1;
            const offsetX = (-dy / length) * 5;
            const offsetY = (dx / length) * 5;
            const offsets = bond.order === 1 ? [0] : bond.order === 2 ? [-1, 1] : [-2, 0, 2];
            return offsets.map((offset) => (
              <line key={`${bond.id}-${offset}`} x1={from.x + offsetX * offset} y1={from.y + offsetY * offset} x2={to.x + offsetX * offset} y2={to.y + offsetY * offset} stroke="#a9c9c0" strokeWidth="3" strokeLinecap="round" />
            ));
          })}
          {atoms.map((atom) => (
            <g key={atom.id} onClick={(event) => { event.stopPropagation(); handleAtomClick(atom.id); }} className="draw-atom">
              <circle cx={atom.x} cy={atom.y} r="23" fill={selectedAtom === atom.id ? "#315a58" : "#172b35"} stroke={selectedAtom === atom.id ? "#b8e1d1" : "#719b91"} strokeWidth="2" />
              <text x={atom.x} y={atom.y + 6} textAnchor="middle" fontSize="19" fontWeight="700" fill="#e3f0e9">{atom.element}</text>
            </g>
          ))}
          {atoms.length === 0 && <text x="450" y="270" textAnchor="middle" fill="#617b7d" fontSize="17">Cliquez ici pour placer le premier atome</text>}
        </svg>
      </div>

      <div className="draw-footer">
        <div className="composition-card">
          <div><span className="draw-tool-label">FORMULE EXPLICITE</span><strong>{composition.formula}</strong></div>
          <div><span className="draw-tool-label">MASSE DES ATOMES PLACÉS</span><strong>{composition.molarMass.toFixed(3)} g·mol⁻¹</strong></div>
          <div><span className="draw-tool-label">STRUCTURE</span><strong>{atoms.length} atomes · {bonds.length} liaisons</strong></div>
        </div>
        <p className="draw-disclaimer">Prototype de dessin 2D : la formule et la masse affichées comptent uniquement les atomes explicitement placés. Aucune valence, charge, aromaticité, stéréochimie ou hydrogène implicite n'est inférée. Ne pas utiliser comme validation d'une structure chimique.</p>
        <p className="draw-message" role="status">{message}</p>
      </div>
    </div>
  );
}

export default DrawWorkspace;
