import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../context/appcontext";
import { useNavigate } from "react-router-dom";

function EmailVerify() {
  const { backendUrl, getUserData, isLoggedIn, userData } = useContext(AppContext);
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!otp) {
      toast.error("Please enter OTP");
      return;
    }

    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(`${backendUrl}/api/auth/verify-account`, {
        otp,
      });

      if (data.success) {
        toast.success("Email verified successfully!");
        await getUserData();  // refresh user data
        navigate("/");
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(error.response?.data?.message || "Verification failed");
    }
  };

  // 🔥 Redirect if already verified
  useEffect(() => {
    if (isLoggedIn && userData?.isAccountVerified) {
      navigate("/");
    }
  }, [isLoggedIn, userData, navigate]);

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">

      <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-7 border border-gray-200">
        
        <h2 className="text-2xl font-medium text-gray-800 text-center">
          Verify Your Email
        </h2>

        <p className="text-center text-gray-500 text-sm mt-1 mb-6">
          Enter the 6-digit OTP sent to your email.
        </p>

        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            maxLength="6"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-300 
                       text-gray-800 text-center text-lg tracking-widest focus:ring-2 
                       focus:ring-gray-300 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg text-sm font-medium
                       bg-gradient-to-r from-gray-200 to-gray-300
                       hover:from-gray-300 hover:to-gray-400
                       text-gray-800 transition shadow-sm"
          >
            Verify Email
          </button>
        </form>

        {/* RESEND OTP */}
        <button
          className="w-full mt-4 text-sm text-gray-600 hover:text-gray-900"
          onClick={() => toast.info("Coming soon (Resend OTP)")}
        >
          Resend OTP
        </button>

      </div>

    </div>
  );
}

export default EmailVerify;
