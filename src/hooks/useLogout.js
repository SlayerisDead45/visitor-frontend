import { useAuth } from "../context/AuthContext";

function useLogout() {
  var { logout } = useAuth();

  // just calling the logout from context
  function doLogout() {
    logout();
  }

  return { doLogout };
}

export default useLogout;