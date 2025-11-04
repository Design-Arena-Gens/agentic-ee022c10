"use client";

import { useMemo, useState } from "react";
import { InsightCards } from "@/components/InsightCards";
import { CurationControls } from "@/components/CurationControls";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ClientBriefPanel } from "@/components/ClientBriefPanel";
import { SelectionPanel } from "@/components/SelectionPanel";
import { ReviewTimeline } from "@/components/ReviewTimeline";
import {
  SelectionFilters,
  applyFilters,
  defaultFilters,
  rankPhotos,
  RankedPhoto,
  focusMoodAffinity
} from "@/lib/analysis";
import { photoInsights } from "@/lib/photoData";
import { ClientRequirement, ClientMood } from "@/lib/types";
import styles from "./page.module.css";

const initialRequirements: ClientRequirement[] = [
  {
    id: "REQ-01",
    label: "Hero portrait for print cover",
    priority: "High",
    notes: "Need sharp portrait, soft light, complementary to Spring palette.",
    focus: ["Portrait"],
    mood: ["Romantic", "Minimal"],
    delivery: "Print",
    due: new Date().toISOString().slice(0, 10)
  },
  {
    id: "REQ-02",
    label: "Documentary sequence for behind-the-scenes story",
    priority: "Medium",
    notes: "Capture energy of the team, candid frames, vivid treatment.",
    focus: ["Behind the Scenes", "Candid"],
    mood: ["Documentary", "Vibrant"],
    delivery: "Digital",
    due: new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  },
  {
    id: "REQ-03",
    label: "Group shot with brand product visible",
    priority: "High",
    notes: "Ensure product placement and even lighting for social launch.",
    focus: ["Group"],
    mood: ["Bold", "Vibrant"],
    delivery: "Social",
    due: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10)
  }
];

function collectMoods(requirements: ClientRequirement[]): ClientMood[] {
  const set = new Set<ClientMood>();
  requirements.forEach((requirement) => requirement.mood.forEach((mood) => set.add(mood)));
  return Array.from(set);
}

function computeRequirementCoverage(
  requirements: ClientRequirement[],
  photos: RankedPhoto[]
): Record<string, number> {
  return requirements.reduce<Record<string, number>>((acc, requirement) => {
    const count = photos.filter((photo) => {
      if (!requirement.focus.includes(photo.shotFocus)) return false;
      return requirement.mood.some((mood) => focusMoodAffinity(photo.shotFocus, mood) >= 0.4);
    }).length;
    acc[requirement.id] = count;
    return acc;
  }, {});
}

export default function DashboardPage() {
  const [filters, setFilters] = useState<SelectionFilters>(defaultFilters);
  const [requirements, setRequirements] =
    useState<ClientRequirement[]>(initialRequirements);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const targetMoods = useMemo(() => collectMoods(requirements), [requirements]);
  const ranked = useMemo(() => rankPhotos(photoInsights, targetMoods), [targetMoods]);
  const filtered = useMemo(
    () => applyFilters(ranked, filters).slice(0, 48),
    [ranked, filters]
  );

  const selectedPhotos = useMemo(
    () => ranked.filter((photo) => selectedIds.has(photo.id)),
    [ranked, selectedIds]
  );

  const coverage = useMemo(
    () => computeRequirementCoverage(requirements, filtered),
    [requirements, filtered]
  );

  function handleToggle(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function handleAddRequirement(newRequirement: ClientRequirement) {
    setRequirements((prev) => [newRequirement, ...prev]);
  }

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div>
          <span className="chip chip--primary">Photon Scout</span>
          <h1>Intelligent shoot curation for photographers who ship fast</h1>
          <p>
            Surface the frames that sell the story, map them to the client brief, and ship a polished
            deck without wading through thousands of shots.
          </p>
        </div>
        <div className={styles.heroStats}>
          <div>
            <strong>{ranked.length}</strong>
            <span>frames analyzed</span>
          </div>
          <div>
            <strong>{filtered.length}</strong>
            <span>curated for this pass</span>
          </div>
          <div>
            <strong>{selectedPhotos.length}</strong>
            <span>staged for delivery</span>
          </div>
        </div>
      </header>

      <InsightCards photos={filtered} />

      <div className={styles.grid}>
        <div className={styles.leftColumn}>
          <CurationControls filters={filters} onUpdate={setFilters} />
          <PhotoGrid items={filtered} selected={selectedIds} onToggle={handleToggle} />
        </div>
        <div className={styles.rightColumn}>
          <ClientBriefPanel
            requirements={requirements}
            coverage={coverage}
            onAddRequirement={handleAddRequirement}
          />
          <SelectionPanel selectedPhotos={selectedPhotos} />
          <ReviewTimeline curatedCount={filtered.length} selectedCount={selectedPhotos.length} />
        </div>
      </div>
    </div>
  );
}
