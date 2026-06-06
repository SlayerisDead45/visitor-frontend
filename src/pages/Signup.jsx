import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useSignup from "../hooks/useSignup";
import { useAuth } from "../context/AuthContext";

function Signup() {
  var [name, setName] = useState("");
  var [email, setEmail] = useState("");
  var [password, setPassword] = useState("");
  var [role, setRole] = useState("visitor");
  var { doSignup, error, loading } = useSignup();
  var { user } = useAuth();
  var navigate = useNavigate();

  function handleSignup() {
    doSignup(name, email, password, role);
  }

  // go to dashboard once user is logged in
  if (user) {
    navigate("/dashboard");
  }

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1>Visitor Pass System</h1>
        <h2>Sign Up</h2>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={function(e) { setName(e.target.value); }}
        />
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
        {/* letting user pick their role */}
        <select value={role} onChange={function(e) { setRole(e.target.value); }}>
          <option value="visitor">Visitor</option>
          <option value="security">Security</option>
          <option value="admin">Admin</option>
        </select>
        {error && <p className="error">{error}</p>}
        <button onClick={handleSignup} disabled={loading}>
          {loading ? "Signing up..." : "Sign Up"}
        </button>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}

export default Signup;