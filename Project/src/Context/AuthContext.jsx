import { Children, createContext, useState } from "react";

export const Auth = createContext();
export const AuthProvider = ({ children }) => {
  const [registeredUsers, setregisteredUsers] = useState(JSON.parse(localStorage.getItem('registeredusres'))||[]);
  const [loggedInUsers, setloggedInUsers] = useState(null);
  console.log(registeredUsers);
  console.log(loggedInUsers);
  return (
    <Auth.Provider
      value={{
        registeredUsers,
        setregisteredUsers,
        loggedInUsers,
        setloggedInUsers,
      }}
    >
      {children}
    </Auth.Provider>
  );
};
