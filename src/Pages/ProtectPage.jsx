import React, { useContext, useState } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

export default function ProtectPage({ children }) {
  let { isLoggIn } = useContext(AuthContext);
  return isLoggIn ? children : <Navigate to={"/login"} />;
}
