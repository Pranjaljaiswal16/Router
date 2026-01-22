import React from "react";
import { NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <div className=" flex justify-center items-center p-[3%] gap-x-6">
      <NavLink className={(e) => (e.isActive ? "text-red-500" : "")} to={"/"}>
        Home
      </NavLink>

      <NavLink
        className={(e) => (e.isActive ? "text-red-500" : "")}
        to={"/about"}
      >
        About
      </NavLink>

      <NavLink
        className={(e) => (e.isActive ? "text-red-500" : "")}
        to={"/products"}
      >
        Products
      </NavLink>

      <NavLink
        className={(e) => (e.isActive ? "text-red-500" : "")}
        to={"/services"}
      >
        Services
      </NavLink>
    </div>
  );
};

export default Nav;
