import { useNavigate } from "react-router-dom";
import "./RoleSelection.css";

export default function RoleSelection() {
  const navigate = useNavigate();

  const selectRole = (role) => {
    navigate("/signup", { state: { role } });
  };

  return (
    <div className="role-page">
      <div className="role-card-wrapper">
        <h1>Choose Your Role</h1>
        <p className="subtitle">
          Select how you want to use the platform
        </p>

        <div className="role-cards">
          <div
            className="role-card"
            onClick={() => selectRole("CUSTOMER")}
          >
            <span className="icon">👤</span>
            <h3>Customer</h3>
            <p>Browse cafes and order food easily</p>
          </div>

          <div
            className="role-card"
            onClick={() => selectRole("OWNER")}
          >
            <span className="icon">🏪</span>
            <h3>Cafe Owner</h3>
            <p>Manage cafe, menu and staff</p>
          </div>

          
        </div>
      </div>
    </div>
  );
}