import { useState } from "react";
import { ethers } from "ethers";
import HealthCareABI from "../contracts/HealthCareABI.json";

const contractAddress = "0x4A4FBeBD4431D7C1D8b2804b7A0F254028fA0383"; // ⚡ Important

const PatientDashboard = () => {
  const [formData, setFormData] = useState({
    id: "",
    testName: "",
    date: "",
    hospitalName: "",
    price: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!window.ethereum) return alert("Please install MetaMask");

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(contractAddress, HealthCareABI, signer);

      const tx = await contract.newRecord(
        parseInt(formData.id),
        ethers.utils.parseEther(formData.price), // Price as ethers
        formData.testName,
        formData.date,
        formData.hospitalName
      );

      await tx.wait();
      alert("Record Submitted Successfully!");
      setFormData({ id: "", testName: "", date: "", hospitalName: "", price: "" });
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Patient Dashboard - Upload Medical Bill</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          style={inputStyle}
          name="id"
          placeholder="Record ID"
          value={formData.id}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          name="testName"
          placeholder="Test Name"
          value={formData.testName}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          name="date"
          placeholder="Date (DD/MM/YYYY)"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          name="hospitalName"
          placeholder="Hospital Name"
          value={formData.hospitalName}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          name="price"
          placeholder="Price (in ETH)"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <button type="submit" style={buttonStyle}>Submit Medical Record</button>
      </form>
    </div>
  );
};

const containerStyle = {
  textAlign: "center",
  marginTop: "60px",
  backgroundColor: "#f8f9fa",
  padding: "30px",
  borderRadius: "12px",
  width: "400px",
  marginLeft: "auto",
  marginRight: "auto",
  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
};

const titleStyle = {
  marginBottom: "30px",
  color: "#333",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const inputStyle = {
  marginBottom: "15px",
  padding: "10px",
  width: "90%",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const buttonStyle = {
  padding: "12px 20px",
  backgroundColor: "#4CAF50",
  color: "white",
  fontSize: "16px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default PatientDashboard;
