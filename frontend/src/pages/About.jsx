import { useAPI } from "../hooks/useAPI";

export default function About() {
  const { data: about, loading } = useAPI('/api/about/');
  return (
    <main className=" relative overflow-hidden">

      {/* Content */}
      <section className="flex flex-col items-center justify-center min-h-screen text-center px-6 md:px-16 pt-[100px] pb-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/ppl.png')" }}
        />
        {/* Blue gradient overlay — matches Figma teal/navy blend */}
        <div className="absolute inset-0 bg-gradient-to-tr min-h-screen from-[#0d2250]/80 via-[#0e4a6e]/90 to-[#0a7a9a]/80" />

        {/* Extra depth layer */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/50 to-blue-500/30" />

        <h1 className="text-4xl clash-heading  z-10 md:text-5xl lg:text-7xl font-extrabold text-white mb-8">
          Who we are ?
        </h1>
        <p className="text-gray-200 z-10 text-sm sm:text-xl md:text-2xl max-w-6xl leading-relaxed">
          {about?.description}
        </p>
      </section>
    </main>
  );
}