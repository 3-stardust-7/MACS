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
      className="relative min-h-screen px-8 py-24 flex flex-col items-center justify-center text-center overflow-hidden"
    >

      {/* GRADIENT OVERLAY (middle) */}
      <div className="absolute inset-0 bg-gradient-to-l from-[#FFAE00] via-[#0e4a6e]/90 to-[#0a7a9a]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-500/30 to-gray-500/30" />
      {/* CONTENT (top) */}
      <div className="relative  z-10 flex flex-col items-center text-center">
        
        <h2 className="clash-heading text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-4">
          Wanna Join Us ?
        </h2>

        <p className="text-gray-300 text-sm sm:text-xl md:text-xl max-w-2xl leading-relaxed mb-10">
          Be part of a community that loves building, learning, and growing together. Join us to explore tech, collaborate on ideas, and make something meaningful.
        </p>

        <a
          href="https://forms.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#F5C518] hover:bg-[#e6b800] text-[#0a1628] text-sm sm:text-xl md:text-2xl tracking-wide px-10 py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-yellow-400/30 hover:scale-105"
        >
          Fill the interest form
        </a>

        <div className="mt-16 w-full max-w-xs">
          <div className="border-t border-white/20 mb-6" />
          <p className="text-gray-300  text-sm sm:text-xl md:text-2xl tracking-widest uppercase mb-5">
            Follow us on
          </p>

          <div className="flex justify-center gap-8">
            <a
              href="https://www.instagram.com/macs.mec?igsh=MWc0bjVkOXA5MGo5aQ%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 text-white hover:opacity-80"
            >
              <InstagramIcon />
              <span className=" text-sm sm:text-xl ">macs.mec</span>
            </a>

           <a
              href="https://www.linkedin.com/company/macs-mec/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 text-white hover:opacity-80"
            >
              <LinkedInIcon />
              <span className=" text-sm sm:text-xl">macs-mec</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}