interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle }) => (
  <div className="rounded-2xl border border-earth-dark/20 bg-white p-6 shadow-md">
    <p className="text-xs uppercase tracking-wide text-earth-dark">{title}</p>
    <p className="mt-3 font-heading text-3xl text-earth-forest">{value}</p>
    {subtitle && <p className="mt-2 text-sm text-earth-dark">{subtitle}</p>}
  </div>
);

export default StatCard;
