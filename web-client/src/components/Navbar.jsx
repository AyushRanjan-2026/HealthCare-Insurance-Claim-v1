// src/components/Navbar.jsx
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    setRole(storedRole || "");
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={navbarStyle}>
      <div style={leftStyle}>
        HealthCare Insurance DApp
      </div>

      <div style={rightStyle}>
        {role ? (
          <>
            <span style={{ marginRight: "20px" }}>
              Logged in as: <strong>{role.toUpperCase()}</strong>
            </span>
            <button style={logoutButtonStyle} onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

const navbarStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 30px",
  backgroundColor: "#4CAF50",
  color: "white",
  fontSize: "18px",
  marginBottom: "20px",
};

const leftStyle = {
  fontWeight: "bold",
};

const rightStyle = {
  display: "flex",
  alignItems: "center",
};

const logoutButtonStyle = {
  backgroundColor: "#ff4d4f",
  border: "none",
  padding: "8px 16px",
  borderRadius: "8px",
  color: "white",
  cursor: "pointer",
};

export default Navbar;
