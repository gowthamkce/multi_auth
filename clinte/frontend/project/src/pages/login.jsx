import React, { useState, useContext } from "react";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AppContext } from "../context/appcontext.jsx";
import { useNavigate } from "react-router-dom";

function Login() {
  const { backendUrl, setIsLoggedIn, getUserData } = useContext(AppContext);
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); 
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // HANDLE SUBMIT
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    axios.defaults.withCredentials = true;

    try {
      // SIGNUP
      if (mode === "signup") {
        const { data } = await axios.post(`${backendUrl}/api/auth/register`, {
          name,
          email,
          password,
        });

        if (data.success) {
          toast.success("Account created!");
          setMode("login");
        } else {
          toast.error(data.message);
        }
      }

      // LOGIN
      else if (mode === "login") {
        const { data } = await axios.post(`${backendUrl}/api/auth/login`, {
          email,
          password,
        });

        if (data.success) {
          toast.success("Login successful!");
          setIsLoggedIn(true);
          await getUserData();
          navigate("/");
        } else {
          toast.error(data.message);
        }
      }

    } catch (err) {
      toast.error("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm bg-white border border-gray-200 rounded-xl shadow-md p-7">

        {/* Title */}
        <h2 className="text-2xl font-medium text-gray-800 text-center">
          {mode === "login" ? "Login" : "Create Account"}
        </h2>

        <p className="text-center text-gray-500 text-sm mt-1 mb-6">
          {mode === "login" ? "Welcome back!" : "Create your new account"}
        </p>

        {/* FORM */}
        <form className="space-y-4" onSubmit={onSubmitHandler}>

          {/* Name (Signup only) */}
          {mode === "signup" && (
            <div className="relative">
              <FiUser className="absolute left-3 top-3 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 bg-gray-50 rounded-lg 
                           border border-gray-300 text-gray-800 text-sm"
              />
            </div>
          )}

          {/* Email */}
          <div className="relative">
            <FiMail className="absolute left-3 top-3 text-gray-400" size={16} />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 bg-gray-50 rounded-lg 
                         border border-gray-300 text-gray-800 text-sm"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FiLock className="absolute left-3 top-3 text-gray-400" size={16} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 bg-gray-50 rounded-lg 
                         border border-gray-300 text-gray-800 text-sm"
            />
          </div>

          {/* Forgot Password → REDIRECT */}
          {mode === "login" && (
            <button
              type="button"
              onClick={() => navigate("/reset-pass")}
              className="text-xs text-gray-600 hover:text-gray-800"
            >
              Forgot password?
            </button>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full mt-3 py-2.5 rounded-lg text-sm font-medium
                       bg-gradient-to-r from-gray-200 to-gray-300
                       hover:from-gray-300 hover:to-gray-400
                       text-gray-800 transition shadow-sm"
          >
            {mode === "login" ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* Mode Switch */}
        <div className="text-center mt-4 text-gray-600 text-xs">
          {mode === "login" ? (
            <>
              Don’t have an account?{" "}
              <button
                onClick={() => setMode("signup")}
                className="text-gray-800 hover:underline"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setMode("login")}
                className="text-gray-800 hover:underline"
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}

export default Login;
