import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

// change this to render url when deploying
var API = "https://visitor-backend-5etq.onrender.com/api";

function useSignup() {
  var [error, setError] = useState(null);
  var [loading, setLoading] = useState(false);
  var { login } = useAuth();

  function doSignup(name, email, password, role) {
    setLoading(true);
    setError(null);

    axios.post(API + "/auth/signup", {
      name: name,
      email: email,
      password: password,
      role: role
    })
      .then(function(res) {
        // logging user in straight after signup
        login(res.data);
        setLoading(false);
      })
      .catch(function(err) {
        setError("error signing up please try again");
        setLoading(false);
      });
  }

  return { doSignup, error, loading };
}

export default useSignup;