import React, { useContext, useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
  const { user, handlesingout } = useContext(AuthContext);

  // -------- THEME TOGGLE LOGIC ----------
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const handleToggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.querySelector("html").setAttribute("data-theme", theme);
  }, [theme]);
  // --------------------------------------

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition ${
              isActive ? "bg-primary text-white" : "hover:bg-yellow-500"
            }`
          }
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/addmodel"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition ${
              isActive ? "bg-primary text-white" : "hover:bg-yellow-500"
            }`
          }
        >
          Add Model
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/allmodel"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition ${
              isActive ? "bg-primary text-white" : "hover:bg-yellow-500"
            }`
          }
        >
          All Model
        </NavLink>
      </li>

      {user && (
        <>
          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition ${
                  isActive ? "bg-primary text-white" : "hover:bg-yellow-500"
                }`
              }
            >
              Profile
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/mymodel"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition ${
                  isActive ? "bg-primary text-white" : "hover:bg-yellow-500"
                }`
              }
            >
              My Model
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/myorder"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition ${
                  isActive ? "bg-primary text-white" : "hover:bg-yellow-500"
                }`
              }
            >
              My Orders
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-md px-4">
      {/* Navbar Start */}
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            {navLinks}
          </ul>
        </div>

        <Link to="/" className="btn btn-ghost text-xl font-bold">
          AI Model Inventory
        </Link>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal space-x-2">{navLinks}</ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end flex items-center gap-3">
        {/* 🌗 THEME TOGGLE BUTTON */}
        <label className="cursor-pointer grid place-items-center group">
          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={handleToggle}
            className="toggle toggle-lg bg-amber-200 border-amber-300 peer shadow-lg"
          />
        </label>

        {/* If User Logged In */}
        {user ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-11 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img
                  src={user.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"}
                  alt="Profile"
                />
              </div>
            </label>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-xl w-56 mt-3 shadow-xl p-3 border border-base-300"
            >
              <li className="px-3 py-2 text-center border-b border-base-300">
                <p className="font-semibold text-lg">{user.displayName}</p>
                <p className="text-xs opacity-70">{user.email}</p>
              </li>

              <li>
                <Link
                  to="/profile"
                  className="hover:bg-primary hover:text-white rounded-md transition"
                >
                  View Profile
                </Link>
              </li>

              <li>
                <Link
                  to="/mymodel"
                  className="hover:bg-primary hover:text-white rounded-md transition"
                >
                  My Models
                </Link>
              </li>

              <li>
                <Link
                  to="/myorder"
                  className="hover:bg-primary hover:text-white rounded-md transition"
                >
                  My Orders
                </Link>
              </li>

              <li className="pt-2">
                <button
                  className="btn btn-error btn-sm w-full text-white"
                  onClick={handlesingout}
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
