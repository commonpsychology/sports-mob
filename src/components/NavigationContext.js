import { createContext, useContext, useState } from "react";

const NavContext = createContext(null);

export function NavProvider({ children }) {
  const [screen, setScreen] = useState("home");
  const [params, setParams] = useState({});

  const navigate = (name, p = {}) => {
    setScreen(name);
    setParams(p);
  };

  return (
    <NavContext.Provider value={{ screen, params, navigate }}>
      {children}
    </NavContext.Provider>
  );
}

export const useNav = () => useContext(NavContext);