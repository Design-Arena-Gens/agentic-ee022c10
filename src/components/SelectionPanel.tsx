"use client";

import { useMemo, useState } from "react";
import { RankedPhoto } from "@/lib/analysis";
import styles from "./SelectionPanel.module.css";

interface Props {
  selectedPhotos: RankedPhoto[];
}

export function SelectionPanel({ selectedPhotos }: Props) {
  const [deliveryMode, setDeliveryMode] = useState<"Client Review" | "Retoucher Handoff" | "Social Drop">(
    "Client Review"
  );
  const [notes, setNotes] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const summary = useMemo(() => {
    const focusBreakdown = selectedPhotos.reduce<Record<string, number>>((acc, photo) => {
      acc[photo.shotFocus] = (acc[photo.shotFocus] ?? 0) + 1;
      return acc;
    }, {});

    const lightingMix = selectedPhotos.reduce<Record<string, number>>((acc, photo) => {
      acc[photo.lighting] = (acc[photo.lighting] ?? 0) + 1;
      return acc;
    }, {});

    return { focusBreakdown, lightingMix };
  }, [selectedPhotos]);

  async function simulateSend() {
    setIsSending(true);
    setSent(false);
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setIsSending(false);
    setSent(true);
  }

  return (
    <section className={`card ${styles.panel}`} aria-label="Delivery planner">
      <header className={styles.header}>
        <div>
          <p className="section-title">Send to client</p>
          <h2>Finalize and package the winning frames</h2>
        </div>
        <span className="chip chip--primary">
          {selectedPhotos.length} {selectedPhotos.length === 1 ? "frame" : "frames"} staged
        </span>
      </header>

      <div className={styles.breakdown}>
        <div>
          <h3>Focus coverage</h3>
          <ul>
            {Object.entries(summary.focusBreakdown).map(([focus, count]) => (
              <li key={focus}>
                <strong>{focus}</strong>
                <span>{count}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Lighting mix</h3>
          <ul>
            {Object.entries(summary.lightingMix).map(([lighting, count]) => (
              <li key={lighting}>
                <strong>{lighting}</strong>
                <span>{count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.form}>
        <label className={styles.formLabel}>
          Delivery mode
          <select value={deliveryMode} onChange={(event) => setDeliveryMode(event.target.value as typeof deliveryMode)}>
            <option value="Client Review">Client Review portal</option>
            <option value="Retoucher Handoff">Retoucher handoff (16-bit TIFF)</option>
            <option value="Social Drop">Social drop (auto watermark)</option>
          </select>
        </label>
        <label className={styles.formLabel}>
          Notes
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Add quick context before sending..."
            rows={3}
          />
        </label>
      </div>

      <button
        type="button"
        onClick={simulateSend}
        disabled={isSending || !selectedPhotos.length}
        className={styles.sendBtn}
      >
        {isSending ? "Packaging selection..." : sent ? "Sent ✓" : "Send selection"}
      </button>
    </section>
  );
}
