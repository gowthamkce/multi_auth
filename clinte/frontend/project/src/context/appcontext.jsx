import { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

axios.defaults.withCredentials=true;

export const AppContextProvider = ({ children }) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  // GET USER DATA
  const getUserData = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/auth/data`, {
        withCredentials: true,
      });

      if (res.data.success) {
        setUserData(res.data.userData);
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error("Error fetching user data");
    }
  };

  // ✅ NEW FUNCTION — CHECK AUTH STATE
  const getAuthState = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/auth/is-auth`,
        {},
        { withCredentials: true }
      );

      if (res.data.success) {
        setIsLoggedIn(true);
        await getUserData(); // load user profile
      } else {
        setIsLoggedIn(false);
        setUserData(null);
      }
    } catch (err) {
      setIsLoggedIn(false);
      setUserData(null);
    }
  };
  useState(()=>{
    getAuthState(); 
  })

  const value = {
    backendUrl,
    isLoggedIn,
    setIsLoggedIn,
    userData,
    setUserData,
    getUserData,
    getAuthState,  // <-- ADDED HERE
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
