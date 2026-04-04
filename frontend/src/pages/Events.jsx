import EventCarousel from "../components/EventCarousel";
import { useAPI } from "../hooks/useAPI";

export default function Events() {
  const { data: events, loading } = useAPI('/api/events/');
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0d2240] via-[#0e4a6e] to-[#0a7a8a] relative overflow-hidden font-sans">

      {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/event.png')" }}
        />

         {/* Blue gradient overlay — matches Figma teal/navy blend */}
        <div className="absolute inset-0 bg-gradient-to-r min-h-screen from-[#0d2250]/80 via-[#0e4a6e]/90 to-[#0a7a9a]/80" />

        {/* Extra depth layer */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/50 to-blue-500/30" />
        
      <section className="relative z-10 pt-[140px] pb-24 px-8 md:px-14 lg:px-20">
        {/* Heading */}
        <div className="mb-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Past Events
          </h2>
          <p className="text-gray-300 text-sm md:text-base max-w-lg leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam
          </p>
        </div>

        {/* Carousel */}
        <EventCarousel events={events || []} />
      </section>
    </main>
  );
}