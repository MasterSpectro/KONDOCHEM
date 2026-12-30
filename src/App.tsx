import { useState } from "react";
import { getModuleById, modules } from "./modules";

type ViewId = "home" | string;

function App() {
  const [activeView, setActiveView] = useState<ViewId>("home");
  const activeModule = activeView === "home" ? undefined : getModuleById(activeView);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">K</div>
          <div>
            <div className="brand-name">KONDOCHEM</div>
            <div className="brand-caption">SCIENTIFIC WORKSPACE</div>
          </div>
        </div>

        <div className="nav-label">ESPACE DE TRAVAIL</div>
        <button className={activeView === "home" ? "nav-item active" : "nav-item"} onClick={() => setActiveView("home")}>
          <span className="nav-icon">⌂</span><span>Vue d'ensemble</span>
        </button>

        <div className="nav-label modules-label">MODULES SCIENTIFIQUES</div>
        <nav aria-label="Modules scientifiques">
          {modules.map((module) => (
            <button
              key={module.id}
              className={activeView === module.id ? "nav-item active" : "nav-item"}
              onClick={() => setActiveView(module.id)}
            >
              <span className="module-glyph">{module.name.slice(0, 1)}</span>
              <span>{module.name}</span>
              {module.status === "planned" && <span className="nav-dot" title="Planifié" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="offline-indicator"><span /> MODE LOCAL</div>
          <div className="version">VERSION 0.1.0 · FONDATIONS</div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">KONDOCHEM <span>/</span> {activeModule?.name ?? "ACCUEIL"}</div>
          <div className="topbar-right"><span className="status-pill">APERÇU DE DÉVELOPPEMENT</span><div className="avatar">K</div></div>
        </header>

        {activeModule ? (
          <section className="content">
            <div className="eyebrow">MODULE SCIENTIFIQUE</div>
            <h1>KONDOCHEM {activeModule.name}</h1>
            <p className="lead">{activeModule.description}.</p>
            <div className="module-panel">
              <div className="panel-symbol">{activeModule.name.slice(0, 1)}</div>
              <div>
                <span className={activeModule.status === "in-development" ? "state state-progress" : "state"}>{activeModule.status === "in-development" ? "EN PRÉPARATION" : "PLANIFIÉ"}</span>
                <h2>{activeModule.status === "in-development" ? "Espace de travail initial" : "Ce module sera intégré progressivement"}</h2>
                <p>{activeModule.status === "in-development"
                  ? "Le socle applicatif est en cours de construction. Les fonctions de dessin moléculaire seront ajoutées après évaluation et validation d'une bibliothèque chimique adaptée."
                  : "Cette rubrique présente la place du module dans l'architecture cible. Elle ne contient pas encore de fonction scientifique opérationnelle."}</p>
              </div>
            </div>
            <p className="footnote">Aucun résultat scientifique n'est calculé dans cette version de l'interface.</p>
          </section>
        ) : (
          <section className="content">
            <div className="eyebrow">ENVIRONNEMENT SCIENTIFIQUE · V0.1</div>
            <h1>La chimie, dans un espace intégré.</h1>
            <p className="lead">Un environnement de travail modulaire pour explorer, analyser et documenter les sciences chimiques.</p>

            <div className="welcome-card">
              <div className="welcome-copy">
                <div className="welcome-tag">BIENVENUE DANS KONDOCHEM</div>
                <h2>Construire. Comprendre.<br /><em>Maîtriser la donnée.</em></h2>
                <p>KONDOCHEM réunit progressivement les outils essentiels du travail chimique, de la structure moléculaire à l'analyse expérimentale.</p>
                <button className="primary-button" onClick={() => setActiveView("draw")}>Explorer DRAW <span>→</span></button>
              </div>
              <div className="molecule-art" aria-hidden="true">
                <svg viewBox="0 0 320 260" role="img">
                  <g fill="none" stroke="#75b6ad" strokeWidth="2">
                    <path d="M160 45 220 80 220 150 160 185 100 150 100 80Z" />
                    <path d="M160 45 160 12M220 80 270 52M220 150 270 178M160 185 160 238M100 150 48 178M100 80 48 52" />
                    <path d="M160 45 160 185M100 80 220 150M220 80 100 150" opacity=".24" />
                  </g>
                  <g fill="#132c38" stroke="#a8d5cb" strokeWidth="2">
                    <circle cx="160" cy="45" r="8"/><circle cx="220" cy="80" r="8"/><circle cx="220" cy="150" r="8"/>
                    <circle cx="160" cy="185" r="8"/><circle cx="100" cy="150" r="8"/><circle cx="100" cy="80" r="8"/>
                    <circle cx="160" cy="12" r="5"/><circle cx="270" cy="52" r="5"/><circle cx="270" cy="178" r="5"/>
                    <circle cx="160" cy="238" r="5"/><circle cx="48" cy="178" r="5"/><circle cx="48" cy="52" r="5"/>
                  </g>
                  <circle cx="160" cy="115" r="15" fill="#b2d9ce" opacity=".16"/>
                  <circle cx="160" cy="115" r="4" fill="#b2d9ce"/>
                </svg>
                <div className="art-label">MOLECULAR THINKING</div>
              </div>
            </div>

            <div className="section-heading"><div><div className="eyebrow">VOTRE ENVIRONNEMENT</div><h2>Les modules</h2></div><span>01 — 08</span></div>
            <div className="module-grid">
              {modules.map((module, index) => (
                <button className="module-card" key={module.id} onClick={() => setActiveView(module.id)}>
                  <div className="module-card-top"><span className="module-number">0{index + 1}</span><span className={module.status === "in-development" ? "card-status active-status" : "card-status"}>{module.status === "in-development" ? "EN PRÉPARATION" : "À VENIR"}</span></div>
                  <div className="module-card-name">{module.name}</div>
                  <div className="module-card-description">{module.description}</div>
                  <div className="module-card-arrow">↗</div>
                </button>
              ))}
            </div>
            <div className="notice"><span>i</span><p><strong>Version fondatrice.</strong> Cette interface est le socle de navigation de KONDOCHEM. Les modules affichés sont des espaces prévus dans la feuille de route, et non des fonctionnalités déjà disponibles.</p></div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;