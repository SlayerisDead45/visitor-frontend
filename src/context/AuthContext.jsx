import { createContext, useState, useContext } from "react";

// i am creating a context so all pages can access the logged in user
var AuthContext = createContext();

function AuthProvider({ children }) {
  // checking if user was already logged in before
  var savedUser = JSON.parse(localStorage.getItem("user"));
  var [user, setUser] = useState(savedUser);

  // this saves user info when they log in
  function login(userData) {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  }

  // this removes user info when they log out
  function logout() {
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// i made this so i dont have to import two things every time i use auth
function useAuth() {
  return useContext(AuthContext);
}

export { AuthProvider, useAuth };