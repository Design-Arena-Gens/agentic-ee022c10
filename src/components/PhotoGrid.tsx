"use client";

import Image from "next/image";
import { useMemo } from "react";
import { RankedPhoto } from "@/lib/analysis";
import { describeRecency } from "@/lib/analysis";
import styles from "./PhotoGrid.module.css";

interface PhotoGridProps {
  items: RankedPhoto[];
  selected: Set<string>;
  onToggle: (photoId: string) => void;
}

export function PhotoGrid({ items, selected, onToggle }: PhotoGridProps) {
  const grouped = useMemo(() => {
    return items.reduce<Record<RankedPhoto["recommendation"], RankedPhoto[]>>(
      (acc, item) => {
        acc[item.recommendation].push(item);
        return acc;
      },
      { Highlight: [], Consider: [], Backup: [] }
    );
  }, [items]);

  const clusters: { label: string; key: RankedPhoto["recommendation"]; hint: string }[] = [
    { label: "AI Highlights", key: "Highlight", hint: "Ready to present" },
    { label: "Worth Considering", key: "Consider", hint: "Strong alternates" },
    { label: "Support Frames", key: "Backup", hint: "Keep in reserve" }
  ];

  return (
    <section className="card" aria-label="Curated photo grid">
      <header className={styles.gridHeader}>
        <div>
          <p className="section-title">Curated Narrative</p>
          <h2 className={styles.title}>Your strongest frames for this shoot</h2>
        </div>
        <span className="chip chip--primary">
          {items.length} curated · {selected.size} selected for delivery
        </span>
      </header>
      <div className={styles.gridWrapper}>
        {clusters.map((cluster) => {
          const bucket = grouped[cluster.key];
          if (!bucket.length) return null;
          return (
            <article key={cluster.key} className={styles.cluster}>
              <header className={styles.clusterHeader}>
                <div>
                  <h3>{cluster.label}</h3>
                  <p>{cluster.hint}</p>
                </div>
                <span className="chip">
                  {bucket.length} {bucket.length === 1 ? "frame" : "frames"}
                </span>
              </header>

              <div className={styles.photoRibbon}>
                {bucket.map((photo) => {
                  const isSelected = selected.has(photo.id);
                  return (
                    <button
                      type="button"
                      key={photo.id}
                      onClick={() => onToggle(photo.id)}
                      className={`${styles.photoCard} ${isSelected ? styles.photoCardSelected : ""}`}
                      aria-pressed={isSelected}
                    >
                      <figure className={styles.figure}>
                        <div className={styles.imageWrap}>
                          <Image
                            src={photo.imageUrl}
                            alt={photo.aiSummary}
                            width={320}
                            height={420}
                            priority={cluster.key === "Highlight"}
                          />
                          <span className={styles.badge}>{Math.round(photo.qualityScore * 100)}</span>
                        </div>
                        <figcaption className={styles.caption}>
                          <span className={styles.captionTitle}>{photo.shotFocus}</span>
                          <span className={styles.captionMeta}>{describeRecency(photo)}</span>
                        </figcaption>
                      </figure>
                      <div className={styles.metrics}>
                        <span>Sharp {Math.round(photo.sharpnessScore * 100)}</span>
                        <span>Emotion {Math.round(photo.emotionScore * 100)}</span>
                        <span>Composition {Math.round(photo.compositionScore * 100)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
