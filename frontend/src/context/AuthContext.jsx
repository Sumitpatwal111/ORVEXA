import React, { createContext, useState } from "react";
 
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [ user, setUser ] = useState(() => {
    const savedUser = localStorage.getItem("userinfo");
    if (!savedUser) return null;

    try {
      return JSON.parse(savedUser);
    } catch (error) {
      console.error("Could not restore the saved user session:", error);
      localStorage.removeItem("userinfo");
      return null;
    }
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("userinfo", JSON.stringify(userData));
  }

  const logout = () => {
    setUser(null);
    localStorage.removeItem("userinfo");
  } 

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
} 


