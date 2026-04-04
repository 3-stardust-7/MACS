import { useState, useRef } from "react";

const CARD_WIDTH = 700; 
const CARD_HEIGHT = 400; 
const GAP = 50;

export default function EventCarousel({ events }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);

  const scrollTo = (index) => {
    setActive(index);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: index * (CARD_WIDTH + GAP),
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    if (trackRef.current) {
      const scrollLeft = trackRef.current.scrollLeft;
      const index = Math.round(scrollLeft / (CARD_WIDTH + GAP));
      setActive(index);
    }
  };

  return (
    <div className="w-full">
      {/* Scrollable track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto md:gap-40 gap-10 sm:gap-20 pb-4 snap-x snap-mandatory scroll-smooth no-scrollbar"
        style={{ scrollbarWidth: "none" }}
      >
        {events.map((event, i) => (
          <EventCard key={i} event={event} />
        ))}
      </div>

      {/* Dot pagination */}
      <div className="flex justify-center gap-2 mt-6">
        {events.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`transition-all duration-300 rounded-full ${
              active === i
                ? "w-6 h-2.5 bg-[#4FC3F7]"
                : "w-2.5 h-2.5 bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function EventCard({ event }) {
  return (
    <div
  className="relative flex-shrink-0 rounded-2xl overflow-hidden snap-start group 
             w-[300px] sm:w-[500px] md:w-[700px]
             min-h-[250px] sm:min-h-[320px] md:min-h-[400px]"
>
      {/* BG image */}
      {event.image && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105"
          style={{
  backgroundImage: event.image
    ? `url('http://localhost:8000${event.image}')`
    : "none"
}}
        />
      )}

      {/* Blue overlay */}
      <div className="absolute inset-0 bg-indigo-600/50" />

      {/* Extra depth layer */}
        <div className="absolute inset-0 bg-gray-900/60" />

      {/* Border */}
      <div className="absolute inset-0 rounded-2xl border border-[#2a6a9a]/50" />

      {/* Content */}
      <div className="relative z-10 md:p-12 sm:p-7 p-2 flex flex-col justify-between h-full min-h-[260px]">
        <div>
          {/* <p className="text-[#4FC3F7] text-xs font-bold tracking-widest uppercase mb-1">
            {event.title}
          </p> */}
          <h3 className="text-white text-sm sm:text-xl md:text-3xl font-extrabold mb-4 leading-snug">
            {event.title}
          </h3>
          <p className="text-gray-400 text-xs mb-2">
          {new Date(event.date).toLocaleDateString()}
        </p>
                <p className="text-gray-300 text-sm sm:text-xl md:text-xl  leading-relaxed whitespace-pre-line">
          {event.description}
        </p>
        </div>

        {event.resourceLink !== undefined && (
          <a
            href={event.resourceLink || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-full px-5 py-2 transition-all duration-200 w-fit"
          >
            Get Resources
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}