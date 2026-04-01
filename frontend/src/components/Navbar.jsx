import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "HOME", to: "/" },
  { label: "ABOUT", to: "/about" },
  { label: "EVENTS", to: "/events" },
  { label: "TEAM", to: "/team" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-8 py-0 h-[100px] flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 border-2 border-white flex items-center justify-center">
          <span className="text-white text-xs font-bold leading-none text-center">
            MACS
          </span>
        </div>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            className={`text-sm font-semibold tracking-widest transition-colors duration-200 ${
              location.pathname === link.to
                ? "text-white"
                : "text-gray-300 hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <Link
          to="/join"
          className="text-sm font-bold tracking-widest text-[#4FC3F7] hover:text-white transition-colors duration-200"
        >
          JOIN US
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden text-white focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg
          className="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {menuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-[100px] left-0 w-full bg-[#0d1b2a]/95 backdrop-blur-md flex flex-col items-center gap-6 py-8 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold tracking-widest text-gray-300 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/join"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-bold tracking-widest text-[#4FC3F7]"
          >
            JOIN US
          </Link>
        </div>
      )}
    </nav>
  );
}