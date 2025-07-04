
import React, { createContext, useContext, useState } from 'react';

const DiscoveryContext = createContext();

export const useDiscovery = () => useContext(DiscoveryContext);

export function DiscoveryProvider({ children }) {
  const [vicinity, setVicinity] = useState(100); // 100 or 500 meters
  const [useLocationToggle, setUseLocationToggle] = useState(true);

  return (
    <DiscoveryContext.Provider value={{
      vicinity,
      setVicinity,
      useLocationToggle,
      setUseLocationToggle
    }}>
      {children}
    </DiscoveryContext.Provider>
  );
}
