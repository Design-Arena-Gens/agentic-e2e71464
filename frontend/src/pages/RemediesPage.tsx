import { useEffect, useState } from 'react';
import api from '../lib/api';
import type { Remedy } from '../types';

const ailments = [
  'all',
  'diabetes',
  'digestive issues',
  'stress',
  'insomnia',
  'cold',
  'flu',
  'arthritis',
  'acne',
];

const RemediesPage: React.FC = () => {
  const [selected, setSelected] = useState('all');
  const [remedies, setRemedies] = useState<Remedy[]>([]);

  const fetchRemedies = async (filter: string) => {
    const { data } = await api.get<{ remedies: Remedy[] }>('/recommendations/remedies', {
      params: filter === 'all' ? {} : { disease: filter },
    });
    setRemedies(data.remedies);
  };

  useEffect(() => {
    fetchRemedies(selected).catch(console.error);
  }, [selected]);

  return (
    <div className="min-h-screen bg-earth-light px-4 pb-16 pt-24 md:px-8">
      <div className="mx-auto max-w-5xl rounded-3xl border border-earth-dark/20 bg-white p-6 shadow-lg md:p-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-earth-dark">Remedies</p>
            <h1 className="mt-2 font-heading text-3xl text-earth-forest">Ancient Healing Library</h1>
            <p className="mt-2 text-earth-dark">
              Explore time-tested formulations that soothe imbalances and nurture resilience.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {ailments.map((ailment) => {
              const active = selected === ailment;
              return (
                <button
                  key={ailment}
                  type="button"
                  onClick={() => setSelected(ailment)}
                  className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition ${
                    active
                      ? 'border-earth-forest bg-earth-forest text-earth-light'
                      : 'border-earth-dark/30 text-earth-dark hover:border-earth-forest hover:text-earth-forest'
                  }`}
                >
                  {ailment}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {remedies.map((remedy) => (
            <article key={remedy._id} className="rounded-2xl border border-earth-dark/20 bg-earth-light/50 p-6 shadow-sm">
              <h3 className="font-heading text-xl text-earth-forest">{remedy.title}</h3>
              <p className="mt-3 text-sm text-earth-dark">{remedy.description}</p>
              <div className="mt-4 rounded-2xl bg-earth-forest/10 p-4 text-sm text-earth-deep">
                <p className="font-semibold uppercase tracking-widest text-earth-forest">How to Use</p>
                <p className="mt-2">{remedy.use}</p>
              </div>
              <p className="mt-4 text-xs uppercase tracking-widest text-earth-dark">
                Supports: {remedy.diseases.join(', ')}
              </p>
            </article>
          ))}
          {remedies.length === 0 && <p className="text-earth-dark">No remedies found for the selected focus.</p>}
        </div>
      </div>
    </div>
  );
};

export default RemediesPage;
