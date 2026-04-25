import React, { createContext, useContext, useState } from "react";

const NavContext = createContext(null);

export function NavProvider({ children }) {
  const [screen, setScreen] = useState("home");
  const [params, setParams] = useState({});

  const navigate = (name, p = {}) => {
    setParams(p);
    setScreen(name);
  };

  return (
    <NavContext.Provider value={{ screen, params, navigate }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  return useContext(NavContext);
}