export type ModuleStatus = "in-development" | "planned";

export interface ProductModule {
  id: string;
  name: string;
  description: string;
  status: ModuleStatus;
}

export const modules: ProductModule[] = [
  { id: "draw", name: "DRAW", description: "Structures moléculaires et réactions", status: "in-development" },
  { id: "3d", name: "3D", description: "Visualisation moléculaire", status: "planned" },
  { id: "spectra", name: "SPECTRA", description: "Traitement des données spectrales", status: "planned" },
  { id: "analytics", name: "ANALYTICS", description: "Calculs analytiques et chimiométrie", status: "planned" },
  { id: "compute", name: "COMPUTE", description: "Orchestration de calculs moléculaires", status: "planned" },
  { id: "lab", name: "LAB", description: "Projets et traçabilité scientifique", status: "planned" },
  { id: "edu", name: "EDU", description: "Apprentissage et pédagogie", status: "planned" },
  { id: "ai", name: "AI", description: "Assistance scientifique optionnelle", status: "planned" }
];

export function getModuleById(id: string): ProductModule | undefined {
  return modules.find((module) => module.id === id);
}