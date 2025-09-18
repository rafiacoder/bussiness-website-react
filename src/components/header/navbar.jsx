import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="h-auto bg-gray-100">
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="ml-2 text-gray-700 hover:text-black"
          >
            <FontAwesomeIcon icon={faSearch} />
          </button>
          {searchOpen && (
            <input
              type="text"
              placeholder="Search..."
              className="ml-2 border rounded px-2 py-1"
            />
          )}
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-bold">BUSINESSLY</h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden md:block w-[150px] px-6 py-2 border-[2px] hover:bg-black hover:text-white transition-colors duration-300">
            Subscribe
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl"
          >
            <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
          </button>
        </div>
      </div>


      <div
        className={`${
          menuOpen ? "block" : "hidden"
        } md:flex justify-center`}
      >
        <ul className="flex flex-col md:flex-row font-medium md:space-x-8">
          {[
            { to: "/", label: "Home" },
            { to: "/stockmarket", label: "StockMarket" },
            { to: "/technology", label: "Technology" },
            { to: "/politics", label: "Politics" },
            { to: "/Automobile", label: "Automobile" },
            { to: "/health", label: "Health" },
          ].map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  isActive
                    ? "block py-2 px-3 font-semibold text-gray-700 hover:text-black"
                    : "block py-2 px-3 text-gray-700 hover:text-black"
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
