import { useState } from "react";
import { connectWallet } from "../utils/connectWallet";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const address = await connectWallet();
    if (address) {
      localStorage.setItem("role", role);
      localStorage.setItem("address", address);

      if (role === "patient") navigate("/patient");
      else if (role === "hospital") navigate("/hospital");
      else if (role === "lab") navigate("/labadmin");
      else if (role === "insurance") navigate("/insuranceadmin");
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Login</h2>

      <select style={selectStyle} value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="">Select Role</option>
        <option value="patient">Patient</option>
        <option value="hospital">Hospital Admin</option>
        <option value="lab">Lab Admin</option>
        <option value="insurance">Insurance Admin</option>
      </select>

      <br /><br />

      <button style={buttonStyle} onClick={handleLogin}>
        Connect Wallet & Login
      </button>
    </div>
  );
};

const containerStyle = {
  textAlign: "center",
  marginTop: "100px",
  padding: "30px",
  backgroundColor: "#f0f8ff",
  borderRadius: "10px",
  width: "350px",
  marginLeft: "auto",
  marginRight: "auto",
  boxShadow: "0 0 10px rgba(0,0,0,0.2)"
};

const titleStyle = {
  fontSize: "28px",
  marginBottom: "20px",
  color: "#333",
};

const selectStyle = {
  padding: "10px",
  width: "80%",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  marginTop: "20px",
  padding: "10px 20px",
  fontSize: "16px",
  borderRadius: "8px",
  backgroundColor: "#4CAF50",
  color: "white",
  border: "none",
  cursor: "pointer",
};

export default Login;
