import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { DailyStat } from '../types';
import { format } from 'date-fns';

interface TrendChartProps {
  data: DailyStat[];
  dataKey: keyof DailyStat;
  label: string;
  unit?: string;
}

const TrendChart: React.FC<TrendChartProps> = ({ data, dataKey, label, unit }) => {
  const chartData = data.map((item) => ({
    ...item,
    displayDate: format(new Date(item.date), 'MMM d'),
  }));

  return (
    <div className="rounded-2xl border border-earth-dark/20 bg-white p-6 shadow-md">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-earth-dark">{label}</h3>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={`color-${String(dataKey)}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f6f52" stopOpacity={0.7} />
                <stop offset="95%" stopColor="#4f6f52" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#d7c9aa" />
            <XAxis dataKey="displayDate" stroke="#8c7b6a" />
            <YAxis stroke="#8c7b6a" />
            <Tooltip
              contentStyle={{ borderRadius: '12px', borderColor: '#d7c9aa' }}
              labelStyle={{ color: '#4f6f52' }}
            />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke="#4f6f52"
              fillOpacity={1}
              fill={`url(#color-${String(dataKey)})`}
              name={label}
              unit={unit}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendChart;
