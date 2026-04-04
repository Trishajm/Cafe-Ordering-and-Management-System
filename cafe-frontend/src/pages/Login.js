import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await api.post("/api/auth/login", {
        email: email.trim(),
        password: password,
      });

      // ✅ store token & role
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("email",email);
      localStorage.setItem("userId",res.data.userId);
     

      // ✅ redirect based on role
      // ✅ FIRST-TIME LOGIN → FORCE PASSWORD RESET
if (res.data.passwordResetRequired === true) {
  navigate("/change-password");
  return;
}

if(res.data.cafeId){
  localStorage.setItem("cafeId",res.data.cafeId);
}

// ✅ normal role-based redirect
if (res.data.role === "ADMIN") {
  navigate("/admin/dashboard");
} else if (res.data.role === "OWNER") {
  navigate("/owner/dashboard");
} else if (res.data.role === "CHEF") {
  navigate("/chef/dashboard");
}else if (res.data.role === "WAITER") {
  navigate("/waiter/dashboard");
}else {
  navigate("/customer");
}

    } catch (error) {
      console.error(error);
      alert("Invalid credentials or account not approved yet");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        {/* LEFT IMAGE */}
        <div className="login-image"></div>

        {/* RIGHT FORM */}
        <div className="login-form">
          <h1>Login</h1>
          <p className="subtitle">
            Access your Cafe Management account
          </p>

          <div className="field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="login-actions">
            <span className="forgot">Forgot password?</span>
          </div>

          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>

          <p className="signup-link">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/signup")}>
              Sign up
            </span>
          </p>
        </div>

      </div>
    </div>
  );
}