import { useEffect, useState } from "react";
import { ethers } from "ethers";
import HealthCareABI from "../contracts/HealthCareABI.json";

const contractAddress = "0x4A4FBeBD4431D7C1D8b2804b7A0F254028fA0383";

const LabAdminDashboard = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchRecords = async () => {
    try {
      if (!window.ethereum) return alert("Please install MetaMask");
      setLoading(true);

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const contract = new ethers.Contract(contractAddress, HealthCareABI, provider);

      const recordIds = await contract.getAllRecordIDs();
      const fetchedRecords = [];

      for (let id of recordIds) {
        const record = await contract.getRecord(id);
        fetchedRecords.push({
          id: record[0].toString(),
          price: ethers.utils.formatEther(record[1]),
          signatureCount: record[2].toString(),
          testName: record[3],
          date: record[4],
          hospitalName: record[5],
          patientAddress: record[6],
        });
      }

      setRecords(fetchedRecords);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching records:", error);
      setLoading(false);
    }
  };

  const approveRecord = async (id) => {
    try {
      if (!window.ethereum) return alert("Please install MetaMask");

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(contractAddress, HealthCareABI, signer);

      const tx = await contract.signRecord(id);
      await tx.wait();

      alert("Record approved successfully by Lab Admin!");
      fetchRecords();
    } catch (error) {
      console.error("Error approving record:", error);
      alert("Failed to approve record.");
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Lab Admin Dashboard - Approve Lab Test Bills</h2>
      {loading ? (
        <p>Loading records...</p>
      ) : (
        <div style={{ marginTop: "20px" }}>
          {records.length === 0 ? (
            <p>No records found.</p>
          ) : (
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>ID</th>
                  <th style={thStyle}>Test Name</th>
                  <th style={thStyle}>Date</th>
                  <th style={thStyle}>Hospital</th>
                  <th style={thStyle}>Price (ETH)</th>
                  <th style={thStyle}>Signatures</th>
                  <th style={thStyle}>Action</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id}>
                    <td style={tdStyle}>{record.id}</td>
                    <td style={tdStyle}>{record.testName}</td>
                    <td style={tdStyle}>{record.date}</td>
                    <td style={tdStyle}>{record.hospitalName}</td>
                    <td style={tdStyle}>{record.price}</td>
                    <td style={tdStyle}>{record.signatureCount}</td>
                    <td style={tdStyle}>
                      {record.signatureCount >= 2 ? (
                        <span style={{ color: "green" }}>Fully Approved ✅</span>
                      ) : (
                        <button style={buttonStyle} onClick={() => approveRecord(record.id)}>
                          Approve
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

const containerStyle = {
  textAlign: "center",
  marginTop: "40px",
  padding: "30px",
  backgroundColor: "#f0f8ff",
  width: "90%",
  maxWidth: "1200px",
  marginLeft: "auto",
  marginRight: "auto",
  borderRadius: "10px",
  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
};

const titleStyle = {
  color: "#333",
  marginBottom: "20px",
};

const tableStyle = {
  margin: "0 auto",
  width: "100%",
  borderCollapse: "collapse",
};

const thStyle = {
  border: "1px solid #ccc",
  padding: "12px",
  backgroundColor: "#007BFF",
  color: "white",
};

const tdStyle = {
  border: "1px solid #ccc",
  padding: "10px",
};

const buttonStyle = {
  backgroundColor: "#007BFF",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default LabAdminDashboard;
