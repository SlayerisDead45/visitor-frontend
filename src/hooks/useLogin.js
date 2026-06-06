import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

// change this to render url when deploying
var API = "https://visitor-backend-5etq.onrender.com/api";

function useLogin() {
  var [error, setError] = useState(null);
  var [loading, setLoading] = useState(false);
  var { login } = useAuth();

  function doLogin(email, password) {
    setLoading(true);
    setError(null);

    axios.post(API + "/auth/login", { email: email, password: password })
      .then(function(res) {
        // saving user data using the auth context
        login(res.data);
        setLoading(false);
      })
      .catch(function(err) {
        setError("invalid email or password");
        setLoading(false);
      });
  }

  return { doLogin, error, loading };
}

export default useLogin;