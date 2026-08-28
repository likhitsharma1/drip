import React from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router'

const Navbar = () => {

  let data = useLocation()
  let navigate = useNavigate()

  console.log(data)

  return (
    <div className="sticky top-0 z-50 border-b-[3px] border-[#14121F] bg-[#FBF7FF]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">

        {/* Logo sticker */}
        <h1 className="-rotate-3 select-none rounded-2xl border-[3px] border-[#14121F] bg-gradient-to-br from-[#FF3D8A] to-[#5B4CFF] px-4 py-1.5 font-display text-xl font-extrabold tracking-tight text-white shadow-[4px_4px_0_#14121F] transition hover:rotate-0">
          drip.
        </h1>

        {/* Nav pills */}
        <div className="flex items-center gap-2 rounded-full border-2 border-[#14121F] bg-white p-1.5 font-mono-alt text-sm">
          <NavLink
            to={"/main"}
            className={({ isActive }) =>
              `rounded-full px-4 py-1.5 font-bold uppercase tracking-tight transition ${
                isActive
                  ? "bg-[#14121F] text-[#C6FF3D]"
                  : "text-[#14121F] hover:bg-[#FBF7FF]"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to={"/main/users"}
            className={({ isActive }) =>
              `rounded-full px-4 py-1.5 font-bold uppercase tracking-tight transition ${
                isActive
                  ? "bg-[#14121F] text-[#C6FF3D]"
                  : "text-[#14121F] hover:bg-[#FBF7FF]"
              }`
            }
          >
            Users
          </NavLink>

          <NavLink
            to={"/main/productspage"}
            className={({ isActive }) =>
              `rounded-full px-4 py-1.5 font-bold uppercase tracking-tight transition ${
                isActive
                  ? "bg-[#14121F] text-[#C6FF3D]"
                  : "text-[#14121F] hover:bg-[#FBF7FF]"
              }`
            }
          >
            Products
          </NavLink>
        </div>

        {/* Logout */}
        <button
          onClick={() => {
            localStorage.removeItem("loggedInUsers")
            navigate("/")
          }}
          className="rounded-full border-2 border-[#14121F] bg-white px-5 py-2 font-mono-alt text-sm font-bold uppercase tracking-tight text-[#14121F] shadow-[3px_3px_0_#14121F] transition hover:-translate-y-0.5 hover:bg-[#FF3D8A] hover:text-white hover:shadow-[5px_5px_0_#14121F] active:translate-y-0 active:shadow-[2px_2px_0_#14121F]"
        >
          Logout →
        </button>

      </div>
    </div>
  )
}

export default Navbar