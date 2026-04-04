import { useState } from "react";

function MemberCard({ member }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex flex-col  items-center gap-3">

      {/* Photo stack — give padding so rotated card isn't clipped */}
      <div className="relative w-[120px] h-[120px] md:w-[180px] md:h-[180px] lg:w-[230px] lg:h-[230px]" style={{ padding: 6 }}>

        {/* Tilted white square behind */}
        <div
          className="absolute bg-white/60 rounded-2xl"
          style={{
            inset: 6,
            transform: "rotate(-10deg)",
          }}
        />

        {/* Front photo square — sits on top, same size */}
        <div
          className="absolute rounded-2xl overflow-hidden border-7 border-white bg-[#1a4a6e]"
          style={{ inset: 8 }}
        >
          {imgError ? (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-white text-3xl font-bold">{member.name[0]}</span>
            </div>
          ) : (
            <img
              src={`http://localhost:8000${member.photo}`}
              alt={member.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          )}
        </div>

      </div>

      {/* Name & role */}
      <div className="text-center">
        <p className="text-white text-xs font-bold leading-snug">{member.name}</p>
        <p className="text-gray-400 text-[10px] leading-tight mt-0.5">{member.position}</p>
      </div>
    </div>
  );
}

export default function TeamGrid({ team = members }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 md:gap-x-0 gap-y-10 md:gap-y-14">
      {team.map((member, i) => (
        <MemberCard key={i} member={member} />
      ))}
    </div>
  );
}