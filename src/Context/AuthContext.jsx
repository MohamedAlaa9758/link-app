import { createContext, useEffect, useState } from "react";
import { getLoggedUserDataApi } from "../Services/authServices";

export const AuthContext = createContext();

export default function AuthContextProvider({ children }) {
  const [isLoggIn, setIsLoggIn] = useState(localStorage.getItem("token") != null);
  const [userData, setUserData] = useState(null);
  async function getLoggedUserData() {
    const response = await getLoggedUserDataApi();
    if (response.message) {
      setUserData(response.user);
    }
  }
  // console.log(userData);
  
  useEffect(() => {
    if (isLoggIn) {
      getLoggedUserData();
    }
  }, [isLoggIn]);
  return <AuthContext.Provider value={{ isLoggIn, setIsLoggIn ,userData ,setUserData }}>{children}</AuthContext.Provider>;
}
