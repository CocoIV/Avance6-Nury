import React, { createContext, useContext, useState } from 'react';

interface UserContextType {
  correo_institucional: string | null;
  setCorreo: (correo: string | null) => void;
}

const UserContext = createContext<UserContextType>({
  correo_institucional: null,
  setCorreo: () => {},
});

export const useUser = () => useContext(UserContext);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [correo_institucional, setCorreo] = useState<string | null>(null);
  return (
    <UserContext.Provider value={{ correo_institucional, setCorreo }}>
      {children}
    </UserContext.Provider>
  );
};
