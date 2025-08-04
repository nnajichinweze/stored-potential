import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import mascot from "../assets/react.svg";

function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false); // Auto-close menu on navigation
  }, [pathname]);

  const baseLink =
    "block px-4 py-2 text-sm rounded-full font-medium transition-all duration-200";
  const active = "bg-[#2C2E3A] text-white shadow-sm";
  const inactive = "text-[#2C2E3A] hover:bg-[#2C2E3A] hover:text-white";

  return (
    <header className="bg-[#EDEDF4] border-b border-[#F4F4FB] shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between md:items-center relative">
        {/* Logo + Title */}
        <div className="flex items-start sm:items-center sm:space-x-4">
          <img src={mascot} alt="Logo" className="w-12 h-12" />
          <div className="text-[#141619]">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
              Stored Potential
            </h1>
            <p className="text-base md:text-lg text-[#2C2E3A] max-w-md">
              I write my thoughts on the energy transition and interesting things on all things batteries and EV charging.
            </p>
          </div>
        </div>

        {/* Hamburger Button (Mobile only) */}
        <div className="absolute top-6 right-6 md:hidden">
          <button
            className="text-[#2C2E3A] focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Nav Links */}
        <nav
          className={`${
            menuOpen ? "flex" : "hidden md:flex"
          } flex-col md:flex-row gap-3 md:gap-4 md:items-center mt-4 md:mt-0 transition-all duration-300 ease-in-out ${
            menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 md:opacity-100 md:translate-y-0"
          }`}
        >
          <Link to="/" className={`${baseLink} ${pathname === "/" ? active : inactive}`}>
            Home
          </Link>
          <Link to="/about" className={`${baseLink} ${pathname === "/about" ? active : inactive}`}>
            About
          </Link>
          <Link to="/contact" className={`${baseLink} ${pathname === "/contact" ? active : inactive}`}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
