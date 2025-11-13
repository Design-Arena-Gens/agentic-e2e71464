const Footer: React.FC = () => (
  <footer className="mt-16 bg-earth-dark/20 py-8 text-sm text-earth-deep">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center md:flex-row md:px-8 md:text-left">
      <div>
        <p className="font-heading text-lg text-earth-deep">AnnapurnaAI</p>
        <p className="mt-1 max-w-xl text-earth-dark">
          Honouring ancient Indian wisdom, empowering modern health journeys through personalised Ayurvedic food guidance.
        </p>
      </div>
      <div className="flex gap-6 text-earth-dark">
        <a href="#!" className="hover:text-earth-forest">
          Privacy
        </a>
        <a href="#!" className="hover:text-earth-forest">
          Terms
        </a>
        <a href="#!" className="hover:text-earth-forest">
          Contact
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
