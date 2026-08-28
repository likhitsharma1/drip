import React from 'react'
import{Outlet} from "react-router"

const AuthLayout = () => {
  return (
    <div>
        <Outlet/>
    </div>
  )
}

export default AuthLayout

// we have two pages in our auth 1 is of login and other is of register