import { useState, lazy, Suspense } from "react";
import { FiSearch, FiRotateCcw, FiCheck } from "react-icons/fi";
import type { Project } from "../config";
import "./styles/ProjectLab.css";

const CameraStudy = lazy(() => import("./CameraStudy"));

// Five rolling-origin folds from the Bhao project scorecard.
const scores = [
  { name: "Last price", mae: 10.74, smape: 2.12 },
  { name: "Drift", mae: 14.51, smape: 2.64 },
  { name: "Moving average", mae: 17.41, smape: 4.02 },
  { name: "LightGBM", mae: 20.62, smape: 3.10 },
  { name: "Seasonal", mae: 23.68, smape: 6.31 },
];

function Forecast() {
  const [unit, setUnit] = useState<"mae" | "smape">("mae");
  const max = Math.max(...scores.map(row => row[unit]));
  return (
    <div className="forecast-study">
      <h4>Forecast error</h4>
      <div className="lab-options">
        <button aria-pressed={unit === "mae"} onClick={() => setUnit("mae")}>MAE · PKR</button>
        <button aria-pressed={unit === "smape"} onClick={() => setUnit("smape")}>sMAPE · %</button>
      </div>
      <div className="score-bars" aria-live="polite">
        {scores.map(row => (
          <div key={row.name}>
            <span>{row.name}</span>
            <div><i style={{ width: (100 * row[unit]) / max + "%" }} /></div>
            <strong>{row[unit].toFixed(2)}{unit === "smape" && "%"}</strong>
          </div>
        ))}
      </div>
      <small>Lower is better · Five backtest folds</small>
    </div>
  );
}

const revisions = [
  { name: "Signed brief", lines: ["Final review on 24 June.", "Delivery includes the web and print editions.", "Maya signs off on the cover."] },
  { name: "First draft", lines: ["Final review on 18 June.", "Delivery includes the web edition.", "Alex signs off on the cover."] },
];

function BriefSearch() {
  const [query, setQuery] = useState("review");
  const [latest, setLatest] = useState(false);
  const term = query.trim().toLowerCase();
  const matches = revisions.slice(0, latest ? 1 : 2).flatMap(revision =>
    revision.lines.map((line, i) => ({
      line, revision: revision.name, number: i + 1, at: line.toLowerCase().indexOf(term),
    })).filter(match => match.at >= 0)
  );

  return (
    <div className="brief-study">
      <h4>Search a sample brief</h4>
      <label><FiSearch /><input type="search" aria-label="Search sample revisions"
        value={query} placeholder="Try review, delivery or cover" onChange={e => setQuery(e.target.value)} /></label>
      <div className="brief-controls">
        <span role="status">{matches.length} {matches.length === 1 ? "match" : "matches"}</span>
        <label><input type="checkbox" checked={latest} onChange={e => setLatest(e.target.checked)} /> Latest only</label>
      </div>
      <div className="brief-results">
        {matches.map(({ line, revision, number, at }) => (
          <div key={revision + number}>
            <small>{revision} · Line {number}</small>
            <p>{line.slice(0, at)}<mark>{line.slice(at, at + term.length)}</mark>{line.slice(at + term.length)}</p>
          </div>
        ))}
        {!matches.length && <button className="action" onClick={() => setQuery("cover")}>Search for “cover” instead</button>}
      </div>
    </div>
  );
}

const designs = ["Orbit", "Echo", "Phase", "Drift"];

function DesignChoice() {
  const [picks, setPicks] = useState<number[]>([]);
  const winner = picks[picks.length - 1] ?? 0;
  const finished = picks.length === designs.length - 1;
  return (
    <div className="design-study">
      <h4 aria-live="polite">{finished ? `Your choice is ${designs[winner]}` : "Pick a festival poster"}</h4>
      <div className="posters">
        {(finished ? [winner] : [winner, picks.length + 1]).map(i => (
          <button key={i} className={`poster poster-${i}`} disabled={finished}
            onClick={() => setPicks([...picks, i])}>
            <strong>{designs[i]}</strong>
            <span aria-hidden="true" />
            <small>Sound festival</small>
            {finished && <FiCheck />}
          </button>
        ))}
      </div>
      <div className="design-actions">
        <span>{finished ? "Shortlist complete" : `Sample round ${picks.length + 1} of 3`}</span>
        <button className="action" onClick={() => setPicks([])} disabled={!picks.length}><FiRotateCcw /> Start over</button>
      </div>
    </div>
  );
}

export default function ProjectLab({ project }: { project: Project }) {
  switch (project.preview) {
    case "camera":
      return <Suspense fallback={<img className="product-image" src={project.image} alt={project.title} />}>
        <CameraStudy />
      </Suspense>;
    case "forecast": return <Forecast />;
    case "brief": return <BriefSearch />;
    case "design": return <DesignChoice />;
    default: return null;
  }
}
