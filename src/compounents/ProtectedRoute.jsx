import React from "react";
import { useRecoilValue } from "recoil";
import { authAtom } from "../state/authState";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const auth = useRecoilValue(authAtom);

  

  if (!auth.token) {
    return <Navigate to="/" replace />
  }

  return children; 
};

export default ProtectedRoute;
