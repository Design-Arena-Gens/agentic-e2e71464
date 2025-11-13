import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';

const diseaseOptions = [
  'diabetes',
  'digestive issues',
  'stress',
  'insomnia',
  'cold',
  'flu',
  'arthritis',
  'acne',
  'skin disorders',
];

const ProfileSetupPage: React.FC = () => {
  const { refreshProfile, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    height: user?.profile?.height?.toString() || '',
    weight: user?.profile?.weight?.toString() || '',
    activityLevel: user?.profile?.activityLevel || 'moderate',
    diseases: user?.profile?.diseases || [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.profile) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleDisease = (disease: string) => {
    setForm((prev) => {
      const diseases = prev.diseases.includes(disease)
        ? prev.diseases.filter((d) => d !== disease)
        : [...prev.diseases, disease];
      return { ...prev, diseases };
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.put('/profile', {
        height: Number(form.height),
        weight: Number(form.weight),
        activityLevel: form.activityLevel,
        diseases: form.diseases,
      });
      await refreshProfile();
      navigate('/dashboard');
    } catch (err) {
      setError('Unable to save profile. Please review your entries.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-earth-light px-4 py-24">
      <div className="mx-auto max-w-4xl rounded-3xl border border-earth-dark/20 bg-white px-6 py-10 shadow-xl md:px-12">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-earth-dark">Personalise</p>
          <h1 className="mt-4 font-heading text-3xl text-earth-forest">Complete Your Ayurvedic Profile</h1>
          <p className="mt-2 text-sm text-earth-dark">
            Share your health metrics so AnnapurnaAI can tailor food remedies just for you.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="mt-10 grid gap-8 md:grid-cols-2">
          {[
            { label: 'Height (cm)', name: 'height', type: 'number', placeholder: '165' },
            { label: 'Weight (kg)', name: 'weight', type: 'number', placeholder: '62' },
          ].map((field) => (
            <div key={field.name} className="flex flex-col">
              <label className="text-sm font-semibold uppercase tracking-wide text-earth-dark">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={(form as Record<string, string>)[field.name]}
                placeholder={field.placeholder}
                onChange={handleChange}
                required
                className="mt-2 rounded-full border border-earth-dark/30 bg-earth-light/40 px-4 py-3 text-sm outline-none transition focus:border-earth-forest focus:ring-2 focus:ring-earth-forest/40"
              />
            </div>
          ))}
          <div>
            <label className="text-sm font-semibold uppercase tracking-wide text-earth-dark">
              Activity Level
            </label>
            <select
              name="activityLevel"
              value={form.activityLevel}
              onChange={handleChange}
              className="mt-2 w-full rounded-full border border-earth-dark/30 bg-earth-light/40 px-4 py-3 text-sm outline-none transition focus:border-earth-forest focus:ring-2 focus:ring-earth-forest/40"
            >
              <option value="sedentary">Sedentary</option>
              <option value="light">Light</option>
              <option value="moderate">Moderate</option>
              <option value="active">Active</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold uppercase tracking-wide text-earth-dark">
              Health Conditions
            </label>
            <div className="mt-3 flex flex-wrap gap-3">
              {diseaseOptions.map((disease) => {
                const active = form.diseases.includes(disease);
                return (
                  <button
                    type="button"
                    key={disease}
                    onClick={() => toggleDisease(disease)}
                    className={`rounded-full border px-4 py-2 text-xs uppercase tracking-wide transition ${
                      active
                        ? 'border-earth-forest bg-earth-forest text-earth-light'
                        : 'border-earth-dark/30 bg-earth-light text-earth-dark hover:border-earth-forest hover:text-earth-forest'
                    }`}
                  >
                    {disease}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="md:col-span-2">
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full rounded-full bg-earth-forest px-6 py-3 text-sm font-semibold uppercase tracking-widest text-earth-light transition hover:bg-earth-deep disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Profile & Continue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetupPage;
