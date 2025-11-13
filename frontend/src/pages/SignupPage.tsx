import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignupPage: React.FC = () => {
  const { signup } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    gender: 'female',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signup({
        ...form,
        age: Number(form.age),
      });
    } catch (err) {
      setError('Signup failed. Please verify your information and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-earth-light px-4 py-24">
      <div className="w-full max-w-2xl rounded-3xl border border-earth-dark/20 bg-white px-8 py-10 shadow-xl md:px-12">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-earth-dark">Join the Community</p>
          <h1 className="mt-3 font-heading text-3xl text-earth-forest">Create Your AnnapurnaAI Account</h1>
          <p className="mt-2 text-sm text-earth-dark">
            Begin crafting Ayurvedic meal plans tailored to your unique constitution.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            { label: 'Full Name', name: 'name', type: 'text' },
            { label: 'Email', name: 'email', type: 'email' },
            { label: 'Password', name: 'password', type: 'password' },
            { label: 'Age', name: 'age', type: 'number' },
          ].map((field) => (
            <div key={field.name} className="flex flex-col">
              <label className="text-sm font-semibold uppercase tracking-wide text-earth-dark">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={(form as Record<string, string>)[field.name]}
                onChange={handleChange}
                required
                className="mt-2 rounded-full border border-earth-dark/30 bg-earth-light/40 px-4 py-3 text-sm outline-none transition focus:border-earth-forest focus:ring-2 focus:ring-earth-forest/40"
              />
            </div>
          ))}
          <div className="flex flex-col">
            <label className="text-sm font-semibold uppercase tracking-wide text-earth-dark">Gender</label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="mt-2 rounded-full border border-earth-dark/30 bg-earth-light/40 px-4 py-3 text-sm outline-none transition focus:border-earth-forest focus:ring-2 focus:ring-earth-forest/40"
            >
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="md:col-span-2">
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full rounded-full bg-earth-forest px-6 py-3 text-sm font-semibold uppercase tracking-widest text-earth-light transition hover:bg-earth-deep disabled:opacity-50"
            >
              {loading ? 'Creating Account...' : 'Signup & Continue'}
            </button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-earth-dark">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-earth-forest hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
