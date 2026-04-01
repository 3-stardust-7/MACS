import EventCarousel from "../components/EventCarousel";

const events = [
  {
    title: "LINUX 101:",
    subtitle: "Getting into Linux",
    description:
      "The session was organized to provide students with insights into the working of Linux and its importance in modern computing environments.",
    image: "/tedx.png",
    resourceLink: "#",
  },
  {
    title: "LINUX 101:",
    subtitle: "Getting into Linux",
    description:
      "The session was organized to provide students with insights into the working of Linux and its importance in modern computing environments.",
    image: "/tedx.png",
    resourceLink: "#",
  },
  {
    title: "LINUX 101:",
    subtitle: "Getting into Linux",
    description:
      "The session was organized to provide students with insights into the working of Linux and its importance in modern computing environments.",
    image: "/tedx.png",
    resourceLink: "#",
  },
  {
    title: "LINUX 101:",
    subtitle: "Getting into Linux",
    description:
      "The session was organized to provide students with insights into the working of Linux and its importance in modern computing environments.",
    image: "/tedx.png",
    resourceLink: "#",
  },
  {
    title: "LINUX 101:",
    subtitle: "Getting into Linux",
    description:
      "The session was organized to provide students with insights into the working of Linux and its importance in modern computing environments.",
    image: "/tedx.png",
    resourceLink: "#",
  },
];

export default function Events() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0d2240] via-[#0e4a6e] to-[#0a7a8a] relative overflow-hidden font-sans">

      {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/event.png')" }}
        />

        {/* Blue gradient overlay — matches Figma teal/navy blend */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-500/75 to-blue-500/95" />

        {/* Extra depth layer */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/50 to-gray-500/30" />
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
        <EventCarousel events={events} />
      </section>
    </main>
  );
}