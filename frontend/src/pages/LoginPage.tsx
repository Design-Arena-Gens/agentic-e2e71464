import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError('Unable to login. Please verify your credentials.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-earth-light px-4 py-24">
      <div className="w-full max-w-md rounded-3xl border border-earth-dark/20 bg-white p-8 shadow-xl">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-earth-dark">Welcome Back</p>
          <h1 className="mt-3 font-heading text-3xl text-earth-forest">Log into AnnapurnaAI</h1>
          <p className="mt-2 text-sm text-earth-dark">
            Continue your personalised Ayurvedic wellness journey.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="text-sm font-semibold uppercase tracking-wide text-earth-dark">Email</label>
            <input
              type="email"
              className="mt-2 w-full rounded-full border border-earth-dark/30 bg-earth-light/40 px-4 py-3 text-sm outline-none transition focus:border-earth-forest focus:ring-2 focus:ring-earth-forest/40"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="text-sm font-semibold uppercase tracking-wide text-earth-dark">Password</label>
            <input
              type="password"
              className="mt-2 w-full rounded-full border border-earth-dark/30 bg-earth-light/40 px-4 py-3 text-sm outline-none transition focus:border-earth-forest focus:ring-2 focus:ring-earth-forest/40"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-earth-forest px-4 py-3 text-sm font-semibold uppercase tracking-wider text-earth-light transition hover:bg-earth-deep disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Login'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-earth-dark">
          New to AnnapurnaAI?{' '}
          <Link to="/signup" className="font-semibold text-earth-forest hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
