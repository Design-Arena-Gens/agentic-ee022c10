"use client";

import { SelectionFilters } from "@/lib/analysis";
import { ClientMood, ShotFocus } from "@/lib/types";
import styles from "./CurationControls.module.css";

interface Props {
  filters: SelectionFilters;
  onUpdate: (filters: SelectionFilters) => void;
}

const focusOptions: ShotFocus[] = [
  "Portrait",
  "Action",
  "Editorial",
  "Detail",
  "Candid",
  "Landscape",
  "Group",
  "Behind the Scenes"
];

const moodOptions: ClientMood[] = ["Bold", "Romantic", "Documentary", "Vibrant", "Minimal"];

export function CurationControls({ filters, onUpdate }: Props) {
  function toggleFocus(option: ShotFocus) {
    const focuses = filters.focuses.includes(option)
      ? filters.focuses.filter((focus) => focus !== option)
      : [...filters.focuses, option];
    onUpdate({ ...filters, focuses });
  }

  function toggleMood(option: ClientMood) {
    const moods = filters.moods.includes(option)
      ? filters.moods.filter((mood) => mood !== option)
      : [...filters.moods, option];
    onUpdate({ ...filters, moods });
  }

  return (
    <section className={`card ${styles.controls}`}>
      <header>
        <p className="section-title">Curation Controls</p>
        <h2>Shape the story the AI surfaces</h2>
      </header>

      <div className={styles.slider}>
        <label htmlFor="score">
          Minimum quality score
          <span>{Math.round(filters.minimumScore * 100)}</span>
        </label>
        <input
          id="score"
          type="range"
          min={0.7}
          max={0.98}
          step={0.01}
          value={filters.minimumScore}
          onChange={(event) => onUpdate({ ...filters, minimumScore: Number(event.target.value) })}
        />
      </div>

      <div className={styles.group}>
        <span className="section-title">Shot focus</span>
        <div className={styles.chips}>
          {focusOptions.map((option) => {
            const active = filters.focuses.includes(option);
            return (
              <button
                type="button"
                key={option}
                className={`chip ${active ? "chip--primary" : ""}`}
                onClick={() => toggleFocus(option)}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.group}>
        <span className="section-title">Mood alignment</span>
        <div className={styles.chips}>
          {moodOptions.map((option) => {
            const active = filters.moods.includes(option);
            return (
              <button
                type="button"
                key={option}
                className={`chip ${active ? "chip--primary" : ""}`}
                onClick={() => toggleMood(option)}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.group}>
        <span className="section-title">Fine tune</span>
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={filters.facesOnly}
            onChange={(event) => onUpdate({ ...filters, facesOnly: event.target.checked })}
          />
          <span>Prefer frames with subjects in focus</span>
        </label>

        <label className={styles.selectWrap}>
          Lighting
          <select
            value={filters.lighting}
            onChange={(event) =>
              onUpdate({
                ...filters,
                lighting: event.target.value as (typeof filters)["lighting"]
              })
            }
          >
            <option value="Any">Any</option>
            <option value="Natural">Natural</option>
            <option value="Studio">Studio</option>
            <option value="Mixed">Mixed</option>
          </select>
        </label>
      </div>
    </section>
  );
}
