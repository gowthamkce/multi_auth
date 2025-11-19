import React, { useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../context/appcontext";
import { useNavigate } from "react-router-dom";

function resetPass() {
  const { backendUrl } = useContext(AppContext);
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1=email, 2=otp, 3=new password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  axios.defaults.withCredentials = true;

  // 1️⃣ SEND OTP  
  const sendOtpHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/send-reset-otp`, { email });

      if (data.success) {
        toast.success("OTP sent to your email");
        setStep(2);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Error sending OTP");
    }
  };

  // 2️⃣ VERIFY OTP  
  const verifyOtpHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/verify-reset-otp`, { email, otp });

      if (data.success) {
        toast.success("OTP Verified!");
        setStep(3); // Next step → set new password
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Invalid OTP");
    }
  };

  // 3️⃣ RESET PASSWORD  
  const resetPasswordHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/reset-password`, {
        email,
        otp,
        newPassword,
      });

      if (data.success) {
        toast.success("Password Reset Successful!");
        navigate("/login");
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error("Failed to reset password");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">
      <div className="w-full max-w-sm bg-white p-7 rounded-xl shadow-md border border-gray-200">

        {/* TITLE */}
        <h2 className="text-2xl font-medium text-gray-800 text-center">
          Reset Password
        </h2>

        {/* STEP DESCRIPTION */}
        <p className="text-center text-gray-500 text-sm mt-1 mb-6">
          {step === 1 && "Enter your email to receive OTP"}
          {step === 2 && "Enter the OTP sent to your email"}
          {step === 3 && "Enter your new password"}
        </p>

        {/* STEP 1 - EMAIL */}
        {step === 1 && (
          <form onSubmit={sendOtpHandler} className="space-y-4">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 bg-gray-50 rounded-lg border"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button className="w-full py-2 bg-gray-200 hover:bg-gray-300 rounded-lg">
              Send OTP
            </button>
          </form>
        )}

        {/* STEP 2 - OTP */}
        {step === 2 && (
          <form onSubmit={verifyOtpHandler} className="space-y-4">
            <input
              type="text"
              maxLength="6"
              placeholder="Enter OTP"
              className="w-full px-4 py-2 bg-gray-50 rounded-lg border text-center tracking-widest"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button className="w-full py-2 bg-gray-200 hover:bg-gray-300 rounded-lg">
              Verify OTP
            </button>
          </form>
        )}

        {/* STEP 3 - NEW PASSWORD */}
        {step === 3 && (
          <form onSubmit={resetPasswordHandler} className="space-y-4">
            <input
              type="password"
              placeholder="New Password"
              className="w-full px-4 py-2 bg-gray-50 rounded-lg border"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <button className="w-full py-2 bg-gray-200 hover:bg-gray-300 rounded-lg">
              Reset Password
            </button>
          </form>
        )}

      </div>
    </div>
  );
}

export default resetPass;
