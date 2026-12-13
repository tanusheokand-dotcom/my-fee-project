import { memo } from "react";

const StatCard = memo(function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <span className="muted">{label}</span>
      <strong>{value}</strong>
    </div>
  );
});

/**
 * Displays high-level writing metrics on the user's Dashboard.
 */
function DashboardStats({ stats }) {
  const items = [
    { label: "Total articles", value: stats.total },
    { label: "Published", value: stats.published },
    { label: "Drafts", value: stats.drafts },
    { label: "Words written", value: stats.words.toLocaleString() },
  ];

  return (
    <div className="stats" aria-label="Article statistics">
      {items.map((item) => (
        <StatCard key={item.label} label={item.label} value={item.value} />
      ))}
    </div>
  );
}

export default memo(DashboardStats);
