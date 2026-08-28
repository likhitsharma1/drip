import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import UserCard from '../Components/UserCard'
import { axiosInstance } from '../config/axiosinstance'

const Userspage = () => {
    const [userData, setuserData] = useState([])
    let getUsersData = async () => {
        try {
          let res = await axiosInstance.get('/users')
          console.log(res);
          setuserData(res.data);
        } catch (error) {
            console.log("feching error")
        }
    };
   useEffect(() => {
    getUsersData();
   }, [])

  return (
    <div className="min-h-screen bg-[#FBF7FF] px-6 py-12 sm:px-10">

      {/* Page header */}
      <div className="mx-auto mb-12 max-w-6xl text-center">
        <span className="-rotate-2 inline-block rounded-full border-2 border-[#14121F] bg-[#5B4CFF] px-4 py-1.5 font-mono-alt text-xs font-bold uppercase tracking-widest text-white shadow-[3px_3px_0_#14121F]">
          the community
        </span>
        <h1 className="mt-5 font-display text-4xl font-extrabold text-[#14121F] sm:text-5xl">
          meet the users
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[#14121F]/60">
          Every member bringing the vibe to the store.
        </p>
      </div>

      {/* Grid fills the screen */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 place-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {
            userData.map((val, i) => (
              <UserCard key={val.id} user={val} index={i} />
            ))
        }
      </div>

      {userData.length === 0 && (
        <p className="mt-20 text-center font-mono-alt text-sm text-[#14121F]/40">
          loading users…
        </p>
      )}
    </div>
  )
}

export default Userspage