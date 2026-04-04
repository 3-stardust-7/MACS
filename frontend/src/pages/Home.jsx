import Events from "./Events";
import About from "./About";
import Team from "./Team";
import JoinUs from "./JoinUs";

export default function Home() {
  return (
    <main className="font-sans">

      {/* ── HERO ── */}
      <section id="home" className="relative w-full min-h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/mec.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFAE00] via-[#0e4a6e]/90 to-[#0a7a9a]/80" />
        <div className="absolute inset-0 bg-gradient-to-tr from-gray-900/50 via-gray-500/30 to-gray-900/90" />

        <div className="relative z-10 flex flex-col justify-center min-h-screen px-8 md:px-16 lg:px-40 pt-[100px]">
          <div className="max-w-4xl">
            <h1 className="clash-heading text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              MEC
              <br />
              Association for
              <br />
              Computer Science
              <br />
              Students
            </h1>
            <br />
            <p className="text-gray-300 text-sm sm:text-xl md:text-2xl leading-relaxed">
              The MEC Association for Computer Science Students is a community driven by curiosity, innovation, and collaboration.
              We bring together passionate minds to explore technology beyond the classroom through workshops, projects, and meaningful discussions.
              Our goal is to empower students to learn, build, and grow into confident problem-solvers ready for the evolving world of computing.
            </p>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="relative">
        <About />
      </section>

      {/* ── EVENTS ── */}
      <section id="events" className="relative">
        <Events />
      </section>

      {/* ── TEAM ── */}
      <section id="team" className="relative">
        <Team />
      </section>

      {/* ── JOIN US ── */}
      <section id="join" className="relative">
        <JoinUs />
      </section>

    </main>
  );
}