import styles from "./ReviewTimeline.module.css";

interface Props {
  curatedCount: number;
  selectedCount: number;
}

export function ReviewTimeline({ curatedCount, selectedCount }: Props) {
  const nodes = [
    {
      title: "AI curation sweep",
      details: `Filtered ${curatedCount} frames from the shoot.`,
      status: "done"
    },
    {
      title: "Editor pass",
      details: "Review highlights and pin alternates for each brief.",
      status: selectedCount ? "active" : "pending"
    },
    {
      title: "Client review deck",
      details: selectedCount
        ? `Ready to package ${selectedCount} hero frames for feedback.`
        : "Awaiting selections to compile the first deck.",
      status: selectedCount ? "pending" : "disabled"
    },
    {
      title: "Delivery & Archive",
      details: "Auto-sync metadata, export retouching list, notify account.",
      status: "disabled"
    }
  ];

  return (
    <section className={`card ${styles.timeline}`}>
      <p className="section-title">Workflow Status</p>
      <h2>Keep the project moving</h2>
      <ol className={styles.steps}>
        {nodes.map((node) => (
          <li key={node.title} data-status={node.status} className={styles.step}>
            <span>{node.title}</span>
            <small>{node.details}</small>
          </li>
        ))}
      </ol>
    </section>
  );
}
