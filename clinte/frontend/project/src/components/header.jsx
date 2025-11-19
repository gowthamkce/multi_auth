import React, { useContext } from "react";
import { Link } from "react-router-dom";
import headerImg from "../imgs/header.svg"; // <-- Import your SVG file
import { AppContext } from "../context/appcontext";


function Header() {
  const {userData} = useContext(AppContext)
  return (
    <header className="w-full bg-gray-50 text-gray-700 px-6 py-16 md:py-24">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center gap-12">

        {/* LEFT TEXT */}
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl md:text-4xl font-medium leading-snug mb-4">
            Welcome {userData? userData.name : "Developer"}!
          </h1>

          <p className="text-base md:text-lg text-gray-600 mb-6 max-w-md">
            Designed with soft colors and a gentle interface to help you stay
            focused and productive in a smooth, distraction-free environment.
          </p>

          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="px-6 py-2.5 text-sm font-medium rounded-full 
                         bg-gradient-to-r from-gray-200 to-gray-300 
                         hover:from-gray-300 hover:to-gray-400 shadow-sm
                         transition-all duration-300"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* RIGHT SVG IMAGE */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
            src={headerImg}
            alt="header illustration"
            className="w-full max-w-md h-auto"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
