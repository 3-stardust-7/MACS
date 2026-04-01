export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0d2240] via-[#0e4a6e] to-[#0a7a8a] relative overflow-hidden">

      {/* Content */}
      <section className="flex flex-col items-center justify-center min-h-screen text-center px-6 md:px-16 pt-[100px] pb-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/ppl.png')" }}
        />
        {/* Blue gradient overlay — matches Figma teal/navy blend */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-500/75 to-blue-500/95" />

        {/* Extra depth layer */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/50 to-gray-500/30" />

        <h1 className="text-4xl z-10 md:text-5xl lg:text-6xl font-extrabold text-white mb-8">
          Who we are ?
        </h1>
        <p className="text-gray-200 z-10 text-sm md:text-base max-w-xl leading-relaxed">
          The MEC Association of Computer Science &amp; Engineering students is
          the official student body for Computer Science &amp; Engineering
          students at Model Engineering College, Thrikkakara. By providing peer
          learning, MACS is the cornerstone of MEC's digital presence.
        </p>
      </section>
    </main>
  );
}