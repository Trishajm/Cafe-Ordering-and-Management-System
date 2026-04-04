import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const ChangePassword = () => {
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const token=localStorage.getItem("token");

      await api.put(
  "/api/auth/change-password",
  {
    email,
    oldPassword,
    newPassword,
    confirmPassword,
  },
  {
    headers:{
      Authorization:'Bearer ${token}',
    },
  }
);
      alert("Password updated successfully");
      localStorage.removeItem("token");
localStorage.removeItem("role");
localStorage.removeItem("tempPasswordRequired");

navigate("/login");

      // ✅ Redirect based on role
      if (role === "ADMIN") {
        navigate("/admin-dashboard");
      } else if (role === "CAFE_OWNER") {
        navigate("/owner-dashboard");
      } else {
        navigate("/");
      }

    } catch (error) {
      console.error(error);
      alert("Failed to update password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* IMAGE SECTION */}
        <div style={styles.imageSection}>
          <img
            src="https://www.creativefabrica.com/wp-content/uploads/2024/04/03/Coffee-HD-image-Ai-Generated-Graphics-94748175-1.jpg"
            alt="Coffee"
            style={styles.image}
          />
        </div>

        {/* FORM SECTION */}
        <div style={styles.formSection}>
          <h2 style={styles.title}>Change Password</h2>
          <p style={styles.subtitle}>
            Update your password to keep your account secure
          </p>

          <input
            type="email"
            value={email || "user@example.com"}
            disabled
            style={{ ...styles.input, background: "#f3f4f6" }}
          />

          <input
            type="password"
            placeholder="Old Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={styles.input}
          />

          <button
            style={styles.button}
            onClick={handleChangePassword}
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f3f4f6",
  },
  card: {
    width: "850px",
    height: "520px",
    display: "flex",
    background: "#ffffff",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  },
  imageSection: {
    width: "50%",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  formSection: {
    width: "50%",
    padding: "50px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  title: {
    fontSize: "28px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "14px",
    marginBottom: "30px",
    color: "#6b7280",
  },
  input: {
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
  },
  button: {
    marginTop: "15px",
    padding: "12px",
    background: "#c08457",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default ChangePassword;