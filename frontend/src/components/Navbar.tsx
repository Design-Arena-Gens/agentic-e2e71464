import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/remedies', label: 'Remedies' },
  { to: '/chatbot', label: 'Chatbot' },
];

const Navbar: React.FC = () => {
  const { token, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-earth-light/90 shadow backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-2 font-heading text-xl text-earth-forest">
          <span className="rounded-full bg-earth-forest px-2 py-1 text-sm font-bold text-earth-light">
            अन्न
          </span>
          AnnapurnaAI
        </Link>
        <button
          className="rounded-md bg-earth-light p-2 text-earth-deep md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div
          className={`${
            open ? 'max-h-96' : 'max-h-0'
          } absolute left-0 right-0 top-full overflow-hidden bg-earth-light transition-all duration-200 md:static md:max-h-full md:flex md:items-center md:gap-6 md:bg-transparent`}
        >
          <div className="flex flex-col items-center gap-4 py-4 md:flex-row md:py-0">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium uppercase tracking-wide ${
                    isActive ? 'text-earth-forest' : 'text-earth-dark hover:text-earth-forest'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            {token ? (
              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
                className="rounded-full border border-earth-forest px-4 py-2 text-sm font-semibold text-earth-forest transition hover:bg-earth-forest hover:text-earth-light"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="rounded-full border border-earth-forest px-4 py-2 text-sm font-semibold text-earth-forest transition hover:bg-earth-forest hover:text-earth-light"
                onClick={() => setOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
