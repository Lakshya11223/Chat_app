import { useState } from "react";

export const useCheckAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState(null);

  const check = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/v1/user/check", {
        credentials: "include", 
      });

      if (!response.ok) {
        setIsAuthenticated(false);
        throw new Error("User is not Authenticated");
      } 
        setIsAuthenticated(true);
      
    } catch (err) {
      setIsAuthenticated(false);
      setError(err.message || "Unknown error");
    }
  };

  return { isAuthenticated, error, check,setIsAuthenticated };
};
