
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHouse, FaBars, FaXmark } from "react-icons/fa6";

function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hide Navbar on User Dashboard
  if (location.pathname === "/user-dashboard") {
    return null;
  }

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed left-0 top-0 z-[100] h-20 w-full border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">

      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 md:px-8 lg:px-10">

        {/* LOGO */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#a9572d] text-white shadow-md">
            <FaHouse className="text-xl" />
          </span>

          <span className="text-xl font-bold text-[#352a20] md:text-2xl">
            Eco <span className="text-[#a9572d]">Home</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-2 md:flex lg:gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition lg:px-5 lg:text-base ${
                location.pathname === link.path
                  ? "bg-[#a9572d] text-white shadow-md"
                  : "text-[#352a20] hover:bg-[#f4e8dd] hover:text-[#a9572d]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* DESKTOP LOGIN */}
        <div className="hidden shrink-0 items-center md:flex">
          <Link
            to="/login"
            className="rounded-full border-2 border-[#a9572d] px-6 py-2.5 text-sm font-semibold text-[#a9572d] transition hover:bg-[#a9572d] hover:text-white"
          >
            Login
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-xl text-[#352a20] hover:bg-[#f4e8dd] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="absolute left-0 top-20 z-[100] w-full border-t border-gray-100 bg-white px-5 py-5 shadow-lg md:hidden">

          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  location.pathname === link.path
                    ? "bg-[#a9572d] text-white"
                    : "text-[#352a20] hover:bg-[#f4e8dd]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-4 border-t border-gray-100 pt-4">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-full bg-[#a9572d] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#874322]"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
