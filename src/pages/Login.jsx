import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useLogin from "../hooks/useLogin";
import { useAuth } from "../context/AuthContext";

function Login() {
  var [email, setEmail] = useState("");
  var [password, setPassword] = useState("");
  var { doLogin, error, loading } = useLogin();
  var { user } = useAuth();
  var navigate = useNavigate();

  function handleLogin() {
    doLogin(email, password);
  }

  // go to dashboard once user is logged in
  if (user) {
    navigate("/dashboard");
  }

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1>Visitor Pass System</h1>
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={function(e) { setEmail(e.target.value); }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={function(e) { setPassword(e.target.value); }}
        />
        {error && <p className="error">{error}</p>}
        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
      </div>
    </div>
  );
}

export default Login;