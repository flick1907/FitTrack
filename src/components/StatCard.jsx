export default function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <span>{label}</span>
      <h1>{value}</h1>
    </div>
  );
}
