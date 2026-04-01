// Instagram and LinkedIn SVG icons inline — no extra lib needed
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function JoinUs() {
  return (
    <section
      id="join"
      className="bg-gradient-to-r min-h-screen from-[#0d2240] via-[#0e4a6e] to-[#0a7a8a] px-8 py-24 flex flex-col items-center justify-center text-center"
    >
      
      {/* Heading + description */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
        Wanna Join Us ?
      </h2>
      <p className="text-gray-300 text-sm md:text-base max-w-md leading-relaxed mb-10">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam
      </p>

      {/* Yellow CTA button — matches Figma exactly */}
      <a
        href="https://forms.google.com" // replace with real form link
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#F5C518] hover:bg-[#e6b800] text-[#0a1628] font-bold text-sm tracking-wide px-10 py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-yellow-400/30 hover:scale-105"
      >
        Fill the interest form
      </a>

      {/* Divider + Follow us */}
      <div className="mt-16 w-full max-w-xs">
        <div className="border-t border-white/20 mb-6" />
        <p className="text-gray-400 text-xs tracking-widest uppercase mb-5">
          Follow us on
        </p>

        {/* Social icons */}
        <div className="flex justify-center gap-8">
          <a
            href="https://instagram.com/macs.mec"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 text-gray-300 hover:text-white transition-colors group"
          >
            <InstagramIcon />
            <span className="text-[10px] tracking-wide">macs.mec</span>
          </a>
          <a
            href="https://linkedin.com/company/macs-mec"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 text-gray-300 hover:text-white transition-colors group"
          >
            <LinkedInIcon />
            <span className="text-[10px] tracking-wide">macs-mec</span>
          </a>
        </div>
      </div>
    </section>
  );
}