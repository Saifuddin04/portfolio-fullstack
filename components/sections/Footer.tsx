const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-gray-400 md:flex-row">

        <p>
          © 2026 Portfolio
        </p>

        <div className="flex gap-6">
          <a href="#">
            GitHub
          </a>

          <a href="#">
            LinkedIn
          </a>

          <a href="#">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;