import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from "../../Components/Layout/Navbar/Navbar.jsx"

export default function MainLayout() {
  return (
    <>
    <Navbar />
      <Outlet/>  


    </>
  )
}
