import TeamGrid from "../components/TeamGrid";
import { useAPI } from "../hooks/useAPI";

export default function Team() {
  const { data: members, loading, error } = useAPI("/api/team/");

  return (
    <section
      id="team"
      className="relative min-h-screen px-8 md:px-14 lg:px-20 py-24 overflow-hidden"
    >
      {/* 🌌 BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/image.png')" }}
      />

      {/* 🎨 GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d2240]/85 via-[#0e4a6e]/75 to-[#FFAE00]/60" />

      {/* 🧾 CONTENT */}
      <div className="relative z-10">
        
        {/* Heading */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Meet the team
          </h2>
          <p className="text-gray-300 text-2xl md:text-base leading-relaxed">
            Meet the minds that make everything possible.A group of passionate individuals building something meaningful.
          </p>
        </div>

        {/* 🔄 Loading */}
        {loading && <p className="text-white">Loading...</p>}

        {/* ❌ Error */}
        {error && <p className="text-red-400">Error: {error}</p>}

        {/* ✅ Data */}
        {!loading && !error && members && (
          <TeamGrid team={members} />
        )}
      </div>
    </section>
  );
}