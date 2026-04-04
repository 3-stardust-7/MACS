import { useState, useEffect } from "react";

const navLinks = [
  { label: "HOME", to: "home" },
  { label: "ABOUT", to: "about" },
  { label: "EVENTS", to: "events" },
  { label: "TEAM", to: "team" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Scroll-spy: watch which section is in view
  useEffect(() => {
    const observers = [];

    navLinks.forEach(({ to }) => {
      const el = document.getElementById(to);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(to);
        },
        { threshold: 0.4 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 sm:px-8 md:px-40 h-[100px] flex items-center justify-between">
      {/* Subtle bg so navbar stays readable while scrolling */}
      <div className="absolute inset-0 bg-transparent backdrop-blur-sm" />

      {/* Logo */}
<div className="relative z-10">
  <button
    onClick={() => scrollTo("home")}
    className="w-10 md:w-14 h-10 md:h-14 border-2 border-white bg-white flex items-center justify-center rounded-md"
  >
    <img
      src="/logo.png"
      alt="MACS"
      className="w-8 md:w-12 h-8 md:h-12 object-contain"
    />
  </button>
</div>

      {/* Desktop Nav */}
      <div className="relative z-10 hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <button
            key={link.label}
            onClick={() => scrollTo(link.to)}
            className={`md:text-xl sm:text-lg text-sm  font-semibold tracking-widest transition-colors duration-200 ${
              activeSection === link.to
                ? "text-white font-bold"
                : "text-gray-300 hover:text-white"
            }`}
          >
            {link.label}
          </button>
        ))}
        <button
          onClick={() => scrollTo("join")}
          className="md:text-xl sm:text-lg text-sm font-bold tracking-widest text-yellow-400 hover:text-white transition-colors duration-200"
        >
          JOIN US
        </button>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="relative z-10 md:hidden text-white focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {menuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-[100px] left-0 w-full bg-[#0d1b2a]/95 backdrop-blur-md flex flex-col items-center gap-6 py-8 md:hidden z-50">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.to)}
              className={`text-sm font-semibold tracking-widest transition-colors ${
                activeSection === link.to ? "text-white" : "text-gray-400"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("join")}
            className="text-sm font-bold tracking-widest text-orange-500"
          >
            JOIN US
          </button>
        </div>
      )}
    </nav>
  );
}