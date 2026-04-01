import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a1628] font-sans">
      {/* ── HERO SECTION ── */}
      <section className="relative w-full min-h-screen overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/mec.png')" }}
        />

        {/* Blue gradient overlay — matches Figma teal/navy blend */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d2240]/85 via-[#0e4a6e]/75 to-[#0a7a8a]/60" />

        {/* Extra depth layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/70 via-transparent to-[#0d1e35]/40" />

        {/* Navbar sits on top of the image */}
        <Navbar />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col justify-center min-h-screen px-8 md:px-16 lg:px-24 pt-[100px]">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              MEC
              <br />
              Association for
              <br />
              Computer Science
              <br />
              Students
            </h1>
            <p className="text-gray-300 text-base md:text-lg max-w-xl leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}