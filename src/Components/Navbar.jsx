import React, { useContext, useState } from "react";
import { Navbar as HerouiNavbar, Image, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

export default function Navbar() {
  const { isLoggIn, setIsLoggIn, setUserData, userData } = useContext(AuthContext);
  const navgate = useNavigate();

  function logOut() {
    localStorage.clear("token");
    setIsLoggIn(null);
    setUserData(null);
    navgate("/login");
  }

  return (
    <>
      <HerouiNavbar>
        <NavbarBrand>
          <Link to={"/"} className="font-bold text-inherit cursor-pointer">
            Link-App
          </Link>
        </NavbarBrand>
        <NavbarContent justify="end">
          {isLoggIn ? (
            <>
              <NavbarItem className="cursor-pointer">
                <NavLink to={"/profile"}>
                  <div className="flex gap-1 justify-center items-center">
                    {userData?.photo ? (
                      <Image width={40} height={40} className=" rounded-full w-8 h-8 " src={userData?.photo} alt={userData?.name} />
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-7"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                        />
                      </svg>
                    )}

                    {userData?.name}
                  </div>
                </NavLink>
              </NavbarItem>

              <NavbarItem onClick={logOut} className="cursor-pointer">
                <div className="flex gap-1 items-center">
                  Logout
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15"
                    />
                  </svg>
                </div>
              </NavbarItem>
            </>
          ) : (
            <>
              <NavbarItem>
                <NavLink to={"/register"}> Sign Up</NavLink>
              </NavbarItem>
              <NavbarItem>
                <NavLink to={"/login"}> Sign in</NavLink>
              </NavbarItem>
            </>
          )}
        </NavbarContent>
      </HerouiNavbar>
    </>
  );
}
