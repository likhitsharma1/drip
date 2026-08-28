import React from "react";

const UserCard = ({ user, index = 0 }) => {
  return (
    <div
      style={{ animation: `cardIn 0.5s ease both`, animationDelay: `${index * 80}ms` }}
      className="group relative w-full max-w-sm -rotate-1 overflow-hidden rounded-[28px] border-[3px] border-[#14121F] bg-white shadow-[6px_6px_0_#14121F] transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-[12px_12px_0_#FF3D8A]"
    >

      {/* Corner blob decoration */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C6FF3D] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40" />

      {/* Top Section */}
      <div className="relative h-28 overflow-hidden bg-gradient-to-br from-[#5B4CFF] to-[#FF3D8A]">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:14px_14px] transition-transform duration-700 group-hover:scale-125" />

        {/* Avatar */}
        <div className="absolute -bottom-10 left-6 flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-[#14121F] bg-[#C6FF3D] font-display text-xl font-extrabold uppercase text-[#14121F] shadow-[3px_3px_0_#14121F] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
          {user?.name?.firstname?.charAt(0)}
          {user?.name?.lastname?.charAt(0)}

          {/* online dot */}
          <span className="absolute -right-0.5 -top-0.5 h-4 w-4 animate-pulse rounded-full border-2 border-white bg-[#5EE88F]" />
        </div>
      </div>

      {/* Card Content */}
      <div className="relative px-6 pb-6 pt-14">

        <h2 className="font-display text-xl font-bold capitalize leading-tight text-[#14121F]">
          {user?.name?.firstname} {user?.name?.lastname}
        </h2>

        <p className="mt-1 inline-block rounded-full border-2 border-[#14121F] bg-[#FBF7FF] px-2.5 py-0.5 font-mono-alt text-xs font-bold text-[#5B4CFF]">
          @{user?.username}
        </p>

        <div className="mt-5 space-y-3.5">

          <div>
            <p className="font-mono-alt text-[10px] font-bold uppercase tracking-widest text-[#14121F]/40">
              Email
            </p>
            <p className="mt-0.5 break-all text-sm text-[#14121F]">
              {user?.email}
            </p>
          </div>

          <div>
            <p className="font-mono-alt text-[10px] font-bold uppercase tracking-widest text-[#14121F]/40">
              Phone
            </p>
            <p className="mt-0.5 text-sm text-[#14121F]">
              {user?.phone}
            </p>
          </div>

          <div>
            <p className="font-mono-alt text-[10px] font-bold uppercase tracking-widest text-[#14121F]/40">
              Location
            </p>
            <p className="mt-0.5 text-sm capitalize text-[#14121F]">
              {user?.address?.city}, {user?.address?.zipcode}
            </p>
          </div>

          <div>
            <p className="font-mono-alt text-[10px] font-bold uppercase tracking-widest text-[#14121F]/40">
              Address
            </p>
            <p className="mt-0.5 text-sm capitalize leading-6 text-[#14121F]/70">
              {user?.address?.number} {user?.address?.street}
            </p>
          </div>

        </div>

        <div className="mt-6 flex items-center justify-between border-t-2 border-dashed border-[#14121F]/15 pt-5">

          <span className="rounded-full border-2 border-[#14121F] bg-[#C6FF3D] px-3 py-1 font-mono-alt text-xs font-bold text-[#14121F]">
            #{user?.id}
          </span>

          <button className="relative overflow-hidden rounded-full border-2 border-[#14121F] bg-[#14121F] px-4 py-2 text-sm font-bold text-white shadow-[3px_3px_0_#FF3D8A] transition hover:-translate-y-0.5 hover:bg-[#FF3D8A] hover:shadow-[3px_3px_0_#14121F] active:translate-y-0">
            View Profile
          </button>

        </div>
      </div>
    </div>
  );
};

export default UserCard;