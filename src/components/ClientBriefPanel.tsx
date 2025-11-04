"use client";

import { useState } from "react";
import { ClientMood, ClientRequirement, ShotFocus } from "@/lib/types";
import styles from "./ClientBriefPanel.module.css";

interface Props {
  requirements: ClientRequirement[];
  coverage: Record<string, number>;
  onAddRequirement: (requirement: ClientRequirement) => void;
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

export function ClientBriefPanel({ requirements, coverage, onAddRequirement }: Props) {
  const [label, setLabel] = useState("");
  const [focus, setFocus] = useState<ShotFocus>("Portrait");
  const [mood, setMood] = useState<ClientMood>("Bold");
  const [due, setDue] = useState<string>(() => new Date().toISOString().slice(0, 10));

  function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!label.trim()) return;
    onAddRequirement({
      id: `REQ-${Date.now()}`,
      label,
      notes: `Prioritize ${focus.toLowerCase()} coverage in a ${mood.toLowerCase()} tone.`,
      priority: "Medium",
      focus: [focus],
      mood: [mood],
      delivery: "Digital",
      due: due
    });
    setLabel("");
  }

  return (
    <aside className={`card ${styles.panel}`} aria-label="Client expectation alignment">
      <p className="section-title">Client Guidance</p>
      <h2 className={styles.title}>Translate the brief into coverage</h2>
      <ul className={styles.requirementList}>
        {requirements.map((requirement) => {
          const delivered = coverage[requirement.id] ?? 0;
          const focusLabel = requirement.focus.join(", ");
          return (
            <li key={requirement.id} className={styles.requirementItem}>
              <header>
                <span className="chip chip--primary">{requirement.priority} priority</span>
                <strong>{requirement.label}</strong>
              </header>
              <p>{requirement.notes}</p>
              <footer>
                <span>{focusLabel}</span>
                <span>{requirement.mood.join(" · ")} mood</span>
                <span>Due {requirement.due}</span>
                <span>{delivered} frames curated</span>
              </footer>
            </li>
          );
        })}
      </ul>

      <form className={styles.quickForm} onSubmit={handleAdd}>
        <legend>Fast brief capture</legend>
        <div className={styles.fieldRow}>
          <label className={styles.formLabel}>
            Requirement
            <input
              type="text"
              placeholder="e.g. Add hero portrait with soft light"
              value={label}
              onChange={(event) => setLabel(event.target.value)}
            />
          </label>
        </div>
        <div className={styles.fieldRow}>
          <label className={styles.formLabel}>
            Focus
            <select value={focus} onChange={(event) => setFocus(event.target.value as ShotFocus)}>
              {focusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.formLabel}>
            Mood
            <select value={mood} onChange={(event) => setMood(event.target.value as ClientMood)}>
              {moodOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.formLabel}>
            Due
            <input value={due} onChange={(event) => setDue(event.target.value)} type="date" />
          </label>
        </div>
        <button type="submit" className={styles.submitBtn}>
          Capture requirement
        </button>
      </form>
    </aside>
  );
}
