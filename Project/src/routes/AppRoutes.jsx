import React from 'react'
//visite data routing react router to know the initialising steps and imports 
import {createBrowserRouter} from "react-router";
import {RouterProvider} from "react-router/dom";
import AuthLayout from '../layouts/AuthLayout';
import LoginPage from '../Pages/LoginPage';
import RegisterPage from '../Pages/RegisterPage';
import MainLayout from '../layouts/MainLayout';
import Homepage from '../Pages/Homepage';
import Userspage from '../Pages/Userspage';
import Productpage from '../Pages/Productpage';

const AppRoutes = () => {
   let router=createBrowserRouter([
    {
        path:"/",
        element:<AuthLayout/>,
        children:[
            {
                path:"",
                element:<LoginPage />
            },
            {
                path:"register",
                element:<RegisterPage />
            }
        ]
    },
    // now we setup routing for our main section
    {
     path:"/main",
     element:<MainLayout />, 
     children:[
        {
            path:"",
            element:<Homepage/>
        },
        {
            path:"users",
            element:<Userspage />
        },
        {
            path:"productspage",
            element:<Productpage />
        }
     ]
    },

   ]) 
  return  <RouterProvider router={router} />;
//   this RouterProvider accepts router jo hum upar banaenge and yr router will have all different route 
}

export default AppRoutes