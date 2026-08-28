import React from 'react'
import { NavLink } from 'react-router'

const Homepage = () => {
  return (
    <div className="min-h-screen bg-[#FBF7FF]">

      {/* Marquee strip */}
      <div className="overflow-hidden border-y-[3px] border-[#14121F] bg-[#14121F] py-2">
        <div className="animate-marquee flex w-max gap-8 font-mono-alt text-sm font-bold uppercase tracking-widest text-[#C6FF3D]">
          {Array(2).fill(0).map((_, i) => (
            <div key={i} className="flex items-center gap-8">
              <span>✦ new drops daily</span>
              <span>✦ trending now</span>
              <span>✦ shop the vibe</span>
              <span>✦ real users, real reviews</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24">

        <div className="pointer-events-none absolute inset-0">
          <div className="animate-blob absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#5B4CFF] opacity-20 blur-3xl" />
          <div className="animate-blob absolute right-0 top-20 h-96 w-96 rounded-full bg-[#FF3D8A] opacity-20 blur-3xl [animation-delay:3s]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">

          <span className="animate-floaty inline-block -rotate-3 rounded-full border-2 border-[#14121F] bg-[#C6FF3D] px-4 py-1.5 font-mono-alt text-xs font-bold uppercase tracking-widest text-[#14121F] shadow-[3px_3px_0_#14121F]">
            ✨ welcome to the club
          </span>

          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] text-[#14121F] sm:text-7xl">
            shop your
            <br />
            <span className="bg-gradient-to-r from-[#FF3D8A] via-[#5B4CFF] to-[#FF3D8A] bg-clip-text text-transparent">
              vibe.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-lg text-[#14121F]/60">
            Browse real people, real products, and a whole lot of drip —
            no cap, just good taste.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <NavLink
              to="/main/productspage"
              className="rounded-full border-2 border-[#14121F] bg-[#14121F] px-7 py-3.5 font-bold text-white shadow-[4px_4px_0_#FF3D8A] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#FF3D8A] active:translate-y-0"
            >
              Shop Products →
            </NavLink>
            <NavLink
              to="/main/users"
              className="rounded-full border-2 border-[#14121F] bg-white px-7 py-3.5 font-bold text-[#14121F] shadow-[4px_4px_0_#14121F] transition hover:-translate-y-0.5 hover:bg-[#C6FF3D] hover:shadow-[6px_6px_0_#14121F] active:translate-y-0"
            >
              Meet the Users
            </NavLink>
          </div>
        </div>
      </section>

      {/* Feature stickers */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-3">

          <div className="-rotate-2 rounded-[28px] border-[3px] border-[#14121F] bg-white p-7 shadow-[6px_6px_0_#14121F] transition hover:-translate-y-1 hover:rotate-0">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#14121F] bg-[#FF3D8A] text-2xl">🛍️</div>
            <h3 className="font-display text-lg font-bold text-[#14121F]">Curated Products</h3>
            <p className="mt-2 text-sm text-[#14121F]/60">Real catalog, real ratings, zero filler.</p>
          </div>

          <div className="rounded-[28px] border-[3px] border-[#14121F] bg-white p-7 shadow-[6px_6px_0_#14121F] transition hover:-translate-y-1">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#14121F] bg-[#C6FF3D] text-2xl">👥</div>
            <h3 className="font-display text-lg font-bold text-[#14121F]">Community First</h3>
            <p className="mt-2 text-sm text-[#14121F]/60">See who's shopping and get to know the crew.</p>
          </div>

          <div className="rotate-2 rounded-[28px] border-[3px] border-[#14121F] bg-white p-7 shadow-[6px_6px_0_#14121F] transition hover:-translate-y-1 hover:rotate-0">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#14121F] bg-[#5B4CFF] text-2xl">⚡</div>
            <h3 className="font-display text-lg font-bold text-[#14121F]">Fast & Fresh</h3>
            <p className="mt-2 text-sm text-[#14121F]/60">New drops, no lag — built different.</p>
          </div>

        </div>
      </section>
    </div>
  )
}

export default Homepage