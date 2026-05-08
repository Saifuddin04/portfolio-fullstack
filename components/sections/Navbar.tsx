"use client";

const Navbar = () => {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">
          Portfolio.
        </h1>

        {/* Nav */}
        <nav className="hidden gap-8 md:flex">
          <a
            href="#about"
            className="text-gray-400 transition hover:text-white"
          >
            About
          </a>

          <a
            href="#skills"
            className="text-gray-400 transition hover:text-white"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="text-gray-400 transition hover:text-white"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="text-gray-400 transition hover:text-white"
          >
            Contact
          </a>
        </nav>

        {/* Button */}
        <a
          href="#contact"
          className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-105"
        >
          Hire Me
        </a>
      </div>
    </header>
  );
};

export default Navbar;