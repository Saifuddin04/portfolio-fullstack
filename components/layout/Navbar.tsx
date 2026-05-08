"use client";

import Link from "next/link";
import {
  Menu,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

const links = [
  {
    name: "Home",
    href: "home",
  },

  {
    name: "About",
    href: "about",
  },

  {
    name: "Skills",
    href: "skills",
  },

  {
    name: "Projects",
    href: "projects",
  },

  {
    name: "Contact",
    href: "contact",
  },
];

const Navbar = () => {
  const [open, setOpen] =
    useState(false);

  const [active, setActive] =
    useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections =
        document.querySelectorAll(
          "section"
        );

      sections.forEach(
        (section) => {
          const top =
            window.scrollY;

          const offset =
            section.offsetTop - 150;

          const height =
            section.offsetHeight;

          const id =
            section.getAttribute(
              "id"
            );

          if (
            top >= offset &&
            top <
              offset + height
          ) {
            setActive(id || "");
          }
        }
      );
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <Link
          href="/"
          className="text-3xl font-bold"
        >
          Portfolio
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-8 md:flex">

          {links.map((link) => (
            <a
              key={link.name}
              href={`#${link.href}`}
              className={`transition ${
                active ===
                link.href
                  ? "text-white"
                  : "text-gray-400"
              }`}
            >
              {link.name}
            </a>
          ))}

        </nav>

        {/* Mobile */}
        <button
          onClick={() =>
            setOpen(!open)
          }
          className="md:hidden"
        >
          {open ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-black/95 md:hidden">

          <nav className="flex flex-col px-6 py-6">

            {links.map((link) => (
              <a
                key={link.name}
                href={`#${link.href}`}
                onClick={() =>
                  setOpen(false)
                }
                className={`py-4 text-lg ${
                  active ===
                  link.href
                    ? "text-white"
                    : "text-gray-400"
                }`}
              >
                {link.name}
              </a>
            ))}

          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;