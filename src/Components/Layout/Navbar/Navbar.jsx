import React, {  useContext } from 'react'

import { Navbar as HeroUINavbar, NavbarBrand, NavbarContent, NavbarItem,  Button, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../Context/AuthContext';

export const AcmeLogo = () => {
  return (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
      <path
        clipRule="evenodd"
        d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};

export default function Navbar() {
  const  {userToken, logout ,userId} = useContext(AuthContext);
  const navigate = useNavigate();

  function  logOutHandel() {
    console.log();
    logout()
    navigate("/auth/login")
  }
  return (
    <HeroUINavbar>
      <NavbarBrand   as={Link} to="/">
        <AcmeLogo />
        <p className="font-bold text-inherit">KUDO</p>
      </NavbarBrand>
<NavbarContent justify="end">
  {userToken ? (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <Avatar isBordered />
      </DropdownTrigger>

      <DropdownMenu aria-label="Profile Actions" variant="flat">
      <DropdownItem key="profile" as={Link} to={`/profile/${userId}`}>
          My Profile
        </DropdownItem>

        <DropdownItem key="logout" color="danger" onClick={logOutHandel}>
          Log Out
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  ) : (
    <>
      <NavbarItem>
        <Link to="/auth/login">Login</Link>
      </NavbarItem>

      <NavbarItem>
        <Link to="/auth/register">Sign Up</Link>
      </NavbarItem>
    </>
  )}
</NavbarContent>
    </HeroUINavbar>
  );
}
