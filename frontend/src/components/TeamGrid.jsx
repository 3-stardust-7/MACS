const members = [
  { name: "Name", role: "Chairperson", image: "/team/member1.jpg" },
  { name: "Name", role: "Chairperson", image: "/team/member2.jpg" },
  { name: "Name", role: "Chairperson", image: "/team/member3.jpg" },
  { name: "Name", role: "Secretary", image: "/team/member4.jpg" },
  { name: "Name", role: "Design Head", image: "/team/member5.jpg" },
  { name: "Name", role: "Design Head", image: "/team/member6.jpg" },
  { name: "Name", role: "Editorial Head", image: "/team/member7.jpg" },
  { name: "Name", role: "Outreach Head", image: "/team/member8.jpg" },
  { name: "Name", role: "Content Head", image: "/team/member9.jpg" },
  { name: "Name", role: "Treasurer", image: "/team/member10.jpg" },
  { name: "Name", role: "Executive", image: "/team/member11.jpg" },
  { name: "Name", role: "Executive", image: "/team/member12.jpg" },
];

export default function TeamGrid({ team = members }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-6 gap-y-10">
      {team.map((member, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          {/* Photo */}
          <div className="w-[72px] h-[72px] md:w-[88px] md:h-[88px] rounded-2xl overflow-hidden border-2 border-white/20 shadow-lg flex-shrink-0">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.parentElement.classList.add(
                  "bg-[#1a4a6e]",
                  "flex",
                  "items-center",
                  "justify-center"
                );
                e.target.parentElement.innerHTML = `<span class="text-white text-2xl font-bold">${member.name[0]}</span>`;
              }}
            />
          </div>

          {/* Info */}
          <div className="text-center">
            <p className="text-white text-xs font-bold leading-tight">{member.name}</p>
            <p className="text-gray-400 text-[10px] leading-tight mt-0.5">{member.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}