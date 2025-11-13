import { Link } from 'react-router-dom';

const Hero: React.FC = () => (
  <section className="relative overflow-hidden rounded-3xl border border-earth-dark/20 bg-hero-texture px-6 py-16 shadow-lg md:px-16">
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.4em] text-earth-dark">Holistic Nourishment</p>
      <h1 className="mt-4 font-heading text-4xl text-earth-deep md:text-5xl">
        Discover Ancient Foods for Modern Health
      </h1>
      <p className="mt-4 text-lg text-earth-dark md:text-xl">
        Personalised Ayurvedic recommendations rooted in the science of doshas, prana, and mindful nourishment.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/signup"
          className="rounded-full bg-earth-forest px-6 py-3 text-sm font-semibold uppercase text-earth-light shadow-lg shadow-earth-forest/30 transition hover:bg-earth-deep"
        >
          Begin Your Journey
        </Link>
        <Link
          to="/dashboard"
          className="rounded-full border border-earth-forest px-6 py-3 text-sm font-semibold uppercase text-earth-forest transition hover:bg-earth-forest hover:text-earth-light"
        >
          Explore Dashboard
        </Link>
      </div>
    </div>
    <div className="pointer-events-none absolute -right-10 bottom-0 hidden h-72 w-72 rounded-full bg-earth-forest/10 blur-3xl md:block" />
  </section>
);

export default Hero;
