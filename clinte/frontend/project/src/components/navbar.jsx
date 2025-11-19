import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/appcontext";
import { toast } from "react-toastify";
import axios from "axios";

function Navbar() {
  const { userData, setUserData, setIsLoggedIn, backendUrl } = useContext(AppContext);
  const [openMenu, setOpenMenu] = useState(false);
  const navigate = useNavigate();

  // SEND EMAIL VERIFICATION OTP
  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(backendUrl + "/api/auth/send-verify-otp");

      if (data.success) {
        toast.success(data.message);
        navigate("/email-verify");
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    }
  };

  // LOGOUT FUNCTION
  const handleLogout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(`${backendUrl}/api/auth/logout`);

      if (data.success) {
        setIsLoggedIn(false);
        setUserData(null);
        toast.success("Account logged out successfully");
        navigate("/login");
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error("Logout failed");
    }

    setOpenMenu(false);
  };

  return (
    <nav className="w-full bg-gray-50 text-gray-700 px-6 py-3 border-b border-gray-200">
      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-lg font-medium tracking-wide">MyApp</h1>

        <div className="relative">

          {/* LOGIN BUTTON */}
          {!userData && (
            <Link
              to="/login"
              className="px-4 py-1.5 text-sm font-medium rounded-full 
                         bg-gradient-to-r from-gray-200 to-gray-300 
                         hover:from-gray-300 hover:to-gray-400 
                         shadow-sm transition-all duration-300"
            >
              Login
            </Link>
          )}

          {/* PROFILE + DROPDOWN */}
          {userData && (
            <div className="flex items-center gap-2">

              {/* Circle Avatar */}
              <div
                onClick={() => setOpenMenu(!openMenu)}
                className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center 
                           cursor-pointer hover:opacity-80 select-none"
              >
                <span className="font-medium text-gray-700">
                  {userData.name?.charAt(0).toUpperCase()}
                </span>
              </div>

              {/* Dropdown Menu */}
              {openMenu && (
                <div className="absolute right-0 mt-12 w-44 bg-white border border-gray-200 
                                rounded-lg shadow-lg py-2 z-50">

                  {/* Close Button */}
                  <button
                    className="absolute top-1 right-2 text-gray-500 hover:text-black text-lg"
                    onClick={() => setOpenMenu(false)}
                  >
                    ✕
                  </button>

                  {/* Verify Email (if not verified) */}
                  {!userData.isAccountVerified && (
                    <button
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                      onClick={() => {
                        setOpenMenu(false);
                        sendVerificationOtp();
                      }}
                    >
                      Verify Email
                    </button>
                  )}

                  {/* Profile */}
                  <button
                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                    onClick={() => {
                      toast.info("Profile page coming soon");
                      setOpenMenu(false);
                    }}
                  >
                    Profile
                  </button>

                  {/* Logout */}
                  <button
                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-600"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>

                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
  