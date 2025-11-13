import { useEffect, useMemo, useState } from 'react';
import { format } from 'date-fns';
import api from '../lib/api';
import StatCard from '../components/StatCard';
import TrendChart from '../components/TrendChart';
import type { DailyStat, HealthSummary, Food } from '../types';

const defaultSummary: HealthSummary = {
  healthScore: 0,
  latest: null,
  history: [],
};

const DashboardPage: React.FC = () => {
  const [summary, setSummary] = useState<HealthSummary>(defaultSummary);
  const [stats, setStats] = useState<DailyStat[]>([]);
  const [personalFoods, setPersonalFoods] = useState<Food[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    waterIntake: '',
    calories: '',
    sleepHours: '',
    weight: '',
    notes: '',
  });

  const loadData = async () => {
    const [summaryRes, statsRes, foodsRes] = await Promise.all([
      api.get<{ healthScore: number; latest: DailyStat | null; history: DailyStat[] }>('/health/summary'),
      api.get<{ stats: DailyStat[] }>('/health/stats'),
      api.get<{ foods: Food[]; diseases: string[] }>('/recommendations/personalized'),
    ]);
    setSummary({
      healthScore: summaryRes.data.healthScore,
      latest: summaryRes.data.latest,
      history: summaryRes.data.history,
    });
    setStats(statsRes.data.stats);
    setPersonalFoods(foodsRes.data.foods);
  };

  useEffect(() => {
    loadData().catch(console.error);
  }, []);

  const latest = summary.latest;

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitStats = async (event: React.FormEvent) => {
    event.preventDefault();
    await api.post('/health/stats', {
      date: form.date,
      waterIntake: form.waterIntake ? Number(form.waterIntake) : undefined,
      calories: form.calories ? Number(form.calories) : undefined,
      sleepHours: form.sleepHours ? Number(form.sleepHours) : undefined,
      weight: form.weight ? Number(form.weight) : undefined,
      notes: form.notes || undefined,
    });
    setShowForm(false);
    await loadData();
  };

  const quickMetrics = useMemo(
    () => [
      {
        title: 'Health Score',
        value: `${summary.healthScore}/100`,
        subtitle: 'Holistic wellness snapshot',
      },
      {
        title: 'Water Intake',
        value: latest?.waterIntake ? `${latest.waterIntake} L` : '—',
        subtitle: 'Track hydration daily',
      },
      {
        title: 'Calories',
        value: latest?.calories ? `${latest.calories} kcal` : '—',
        subtitle: 'Stay aligned with dosha balance',
      },
      {
        title: 'Sleep',
        value: latest?.sleepHours ? `${latest.sleepHours} hrs` : '—',
        subtitle: 'Prioritise rhythmic rest',
      },
    ],
    [summary.healthScore, latest],
  );

  return (
    <div className="min-h-screen bg-earth-light px-4 pb-16 pt-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-earth-dark/20 bg-white p-6 shadow-lg md:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-earth-dark">Dashboard</p>
              <h1 className="mt-2 font-heading text-3xl text-earth-forest">Daily Wellness Overview</h1>
              <p className="mt-2 text-earth-dark">
                Review your vital metrics, progress trends, and personalised nourishment paths.
              </p>
            </div>
            <button
              className="self-start rounded-full bg-earth-forest px-5 py-3 text-xs font-semibold uppercase tracking-widest text-earth-light transition hover:bg-earth-deep"
              onClick={() => setShowForm(true)}
            >
              Add Today&apos;s Stats
            </button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {quickMetrics.map((metric) => (
              <StatCard key={metric.title} {...metric} />
            ))}
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <TrendChart data={summary.history} dataKey="weight" label="Weight Trend" unit="kg" />
            <TrendChart data={summary.history} dataKey="calories" label="Calorie Balance" unit="kcal" />
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-earth-dark/20 bg-white p-6 shadow-lg md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-heading text-2xl text-earth-forest">Personalised Food Pathway</h2>
              <p className="mt-2 text-sm text-earth-dark">
                Curations inspired by your profile to nourish balance and vitality.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {personalFoods.map((food) => (
              <div key={food._id} className="rounded-2xl border border-earth-dark/10 bg-earth-light/40 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-heading text-xl text-earth-forest">{food.name}</h3>
                    <p className="mt-2 text-sm text-earth-dark">{food.description}</p>
                  </div>
                  <span className="rounded-full bg-earth-forest/10 px-3 py-1 text-xs uppercase text-earth-forest">
                    {food.diseases[0] ?? 'Wellness'}
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-earth-dark">Benefits</p>
                  <ul className="mt-2 flex flex-wrap gap-2 text-xs text-earth-forest">
                    {food.benefits.map((benefit) => (
                      <li key={benefit} className="rounded-full bg-earth-forest/10 px-3 py-1">
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            {personalFoods.length === 0 && (
              <p className="text-sm text-earth-dark">
                Complete your profile to unlock bespoke Ayurvedic food recommendations.
              </p>
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-earth-deep/30 px-4 backdrop-blur">
          <div className="w-full max-w-xl rounded-3xl border border-earth-dark/20 bg-white p-6 shadow-2xl md:p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl text-earth-forest">Log Daily Health</h2>
              <button
                onClick={() => setShowForm(false)}
                className="rounded-full p-2 text-earth-dark hover:bg-earth-light"
                aria-label="Close form"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={submitStats} className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-earth-dark">Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleFormChange}
                  className="mt-2 w-full rounded-full border border-earth-dark/30 bg-earth-light/40 px-4 py-3 text-sm outline-none transition focus:border-earth-forest focus:ring-2 focus:ring-earth-forest/40"
                  required
                />
              </div>
              {[
                { name: 'waterIntake', label: 'Water Intake (L)', placeholder: '2.5' },
                { name: 'calories', label: 'Calories', placeholder: '2000' },
                { name: 'sleepHours', label: 'Sleep Hours', placeholder: '7' },
                { name: 'weight', label: 'Weight (kg)', placeholder: '61' },
              ].map((field) => (
                <div key={field.name}>
                  <label className="text-xs font-semibold uppercase tracking-widest text-earth-dark">
                    {field.label}
                  </label>
                  <input
                    type="number"
                    step="any"
                    name={field.name}
                    placeholder={field.placeholder}
                    value={(form as Record<string, string>)[field.name]}
                    onChange={handleFormChange}
                    className="mt-2 w-full rounded-full border border-earth-dark/30 bg-earth-light/40 px-4 py-3 text-sm outline-none transition focus:border-earth-forest focus:ring-2 focus:ring-earth-forest/40"
                  />
                </div>
              ))}
              <div className="md:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-earth-dark">
                  Reflections
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleFormChange}
                  rows={3}
                  className="mt-2 w-full rounded-2xl border border-earth-dark/30 bg-earth-light/40 px-4 py-3 text-sm outline-none transition focus:border-earth-forest focus:ring-2 focus:ring-earth-forest/40"
                  placeholder="Share how you felt today, energy levels, mood..."
                />
              </div>
              <div className="md:col-span-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-full border border-earth-dark/40 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-earth-dark hover:border-earth-forest hover:text-earth-forest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-earth-forest px-6 py-3 text-xs font-semibold uppercase tracking-widest text-earth-light transition hover:bg-earth-deep"
                >
                  Save Stats
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
