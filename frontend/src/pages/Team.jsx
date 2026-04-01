import TeamGrid from "../components/TeamGrid";

export default function Team() {
  return (
    <section
      id="team"
      className="min-h-screen bg-gradient-to-br from-[#0d2240] via-[#0e4a6e] to-[#0a7a8a] px-8 md:px-14 lg:px-20 py-24"
    >
      
      {/* Heading */}
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Meet the team
        </h2>
        <p className="text-gray-300 text-sm md:text-base max-w-lg leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam
        </p>
      </div>

      {/* Grid */}
      <TeamGrid />
    </section>
  );
}