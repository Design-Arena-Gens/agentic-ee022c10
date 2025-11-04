import styles from "./InsightCards.module.css";
import { summarize } from "@/lib/analysis";
import { RankedPhoto } from "@/lib/analysis";

interface Props {
  photos: RankedPhoto[];
}

export function InsightCards({ photos }: Props) {
  const stats = summarize(photos);

  return (
    <section className={styles.wrapper} aria-label="AI shoot summary">
      <article className="card">
        <p className="section-title">Curation Pulse</p>
        <div className={styles.metric}>
          <span className={styles.superNumber}>{stats.highlightCount}</span>
          <div>
            <h3>Client ready frames picked</h3>
            <p>Top-tier quality above 90 — ready to surface in the first review pass.</p>
          </div>
        </div>
      </article>

      <article className="card">
        <p className="section-title">Depth Check</p>
        <div className={styles.metric}>
          <span className={styles.superNumber}>{stats.considerCount}</span>
          <div>
            <h3>Strong alternates on standby</h3>
            <p>Curated for coverage, balancing mood board expectations and brief notes.</p>
          </div>
        </div>
        <footer className={styles.metaInline}>
          <span className="chip">Avg. score {Math.round(stats.averageScore * 100)}</span>
          <span className="chip">{stats.faceCoverage}% face coverage</span>
        </footer>
      </article>

      <article className="card">
        <p className="section-title">Location Heatmap</p>
        <div className={styles.locations}>
          {stats.topLocations.map(([location, count]) => (
            <div key={location} className={styles.location}>
              <strong>{location}</strong>
              <small>{count} hero frames</small>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
