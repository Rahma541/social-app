import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from "../../Components/Layout/Footer/Footer.jsx"

export default function AuthLayout() {
  return (
    <>
      <Outlet/>
      <Footer/>
    </>
  )
}
