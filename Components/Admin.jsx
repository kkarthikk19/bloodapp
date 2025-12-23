import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogActions
} from "@mui/material";
import "./Panel.css";

const Admin = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [donors, setDonors] = useState([]);
  const [receivers, setReceivers] = useState([]);
  const [deleteUser, setDeleteUser] = useState(null); // { id, type }
  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // 🔄 Fetch all users
  useEffect(() => {
    axios
      .get("http://localhost:3000/donors") // donors API
      .then((res) => setDonors(res.data))
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:3000/receivers") // receivers API
      .then((res) => setReceivers(res.data))
      .catch((err) => console.error(err));
  }, []);

  // ❌ Delete user
  const handleDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:3000/${deleteUser.type}/${deleteUser.id}`
      );
      setDeleteUser(null);
      fetchUsers(); // refresh table
    } catch (err) {
      console.error(err);
    }
  };

  // 🎨 Styles
  const tableStyle = {
    width: "1000px",
    mx: "auto",
    mt: 3,
    borderRadius: 2,
    boxShadow: 4,
    overflow: "hidden"
  };

  const headerCell = {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  };









// Inside Admin.jsx - Updated Functions
const fetchUsers = () => {
  axios.get("http://localhost:3000/donors").then((res) => setDonors(res.data));
  axios.get("http://localhost:3000/receivers").then((res) => setReceivers(res.data));
};

const handleRequestAction = async (id, status) => {
  try {
    // Hits the new dynamic route in index.js
    await axios.put(`http://localhost:3000/request/${id}/${status}`);
    fetchUsers(); // Refresh data without reloading page
  } catch (err) {
    console.error("Action failed", err);
  }
};












  return (
    <div className="page">
      {/* NAVBAR */}
      <div className="admin-navbar">
        <span className="nav-title">Admin Panel</span>

        <div className="menu-container">
          <button className="menu-btn" onClick={() => setShowMenu(!showMenu)}>
            ☰
          </button>

          {showMenu && (
            <div className="dropdown">
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>

      {/* WELCOME */}
      <div className="welcome-text">
        Welcome {user?.name || "User"}
      </div>

      {/* ================= DONOR TABLE ================= */}
      <h2 style={{ textAlign: "center", marginTop: "30px" }}>
        Donor Details
      </h2>

      <TableContainer component={Paper} sx={tableStyle}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e62f2f" }}>
              <TableCell sx={headerCell}>Sl No</TableCell>
              <TableCell sx={headerCell}>Name</TableCell>
              <TableCell sx={headerCell}>Username</TableCell>
              <TableCell sx={headerCell}>Email</TableCell>
              <TableCell sx={headerCell}>Phone No</TableCell>
              <TableCell sx={headerCell}>Age</TableCell>
              <TableCell sx={headerCell}>Blood Group</TableCell>
              <TableCell sx={headerCell}>Action</TableCell>
              <TableCell sx={headerCell}>Accpet or Reject</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {donors.map((donor, index) => (
             <TableRow key={donor._id}>
  <TableCell align="center">{index + 1}</TableCell>
  <TableCell align="center">{donor.name}</TableCell>
  <TableCell align="center">{donor.username}</TableCell>
  <TableCell align="center">{donor.email}</TableCell>
  <TableCell align="center">{donor.phonenum}</TableCell>
  <TableCell align="center">{donor.age}</TableCell>
  <TableCell align="center">{donor.bloodgroup}</TableCell>

  {/* DELETE COLUMN */}
  <TableCell align="center">
    <Button
      color="error"
      variant="contained"
      size="small"
      onClick={() =>
        setDeleteUser({ id: donor._id, type: "donors" })
      }
    >
      DELETE
    </Button>
  </TableCell>

  {/* ACCEPT / REJECT COLUMN */}
  <TableCell align="center">
    {donor.requestStatus === "pending" ? (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px"
        }}
      >
        <Button
          color="success"
          variant="contained"
          size="small"
         onClick={() => handleRequestAction(donor._id, "accepted")}
        >
          ACCEPT
        </Button>

        <Button
          color="error"
          variant="contained"
          size="small"
          onClick={async () => {
            await axios.put(
              `http://localhost:3000/request/${donor._id}/rejected`
            );
            window.location.reload();
          }}
        >
          REJECT
        </Button>
      </div>
    ) : (
      <span style={{ color: "gray" }}>—</span>
    )}
  </TableCell>
</TableRow>


            ))}
            
          </TableBody>
        </Table>
      </TableContainer>

      {/* ================= RECEIVER TABLE ================= */}
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Receiver Details
      </h2>

      <TableContainer component={Paper} sx={tableStyle}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e62f2f" }}>
              <TableCell sx={headerCell}>Sl No</TableCell>
              <TableCell sx={headerCell}>Name</TableCell>
              <TableCell sx={headerCell}>Username</TableCell>
              <TableCell sx={headerCell}>Email</TableCell>
              <TableCell sx={headerCell}>Phone No</TableCell>
              <TableCell sx={headerCell}>Age</TableCell>
              <TableCell sx={headerCell}>Blood Group</TableCell>
              <TableCell sx={headerCell}>Action</TableCell>
              <TableCell sx={headerCell}>Accept or Reject</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {receivers.map((receiver, index) => (
              <TableRow key={receiver._id}>
  <TableCell align="center">{index + 1}</TableCell>
  <TableCell align="center">{receiver.name}</TableCell>
  <TableCell align="center">{receiver.username}</TableCell>
  <TableCell align="center">{receiver.email}</TableCell>
  <TableCell align="center">{receiver.phonenum}</TableCell>
  <TableCell align="center">{receiver.age}</TableCell>
  <TableCell align="center">{receiver.bloodgroup}</TableCell>

  {/* DELETE COLUMN */}
  <TableCell align="center">
    <Button
      color="error"
      variant="contained"
      size="small"
      onClick={() =>
        setDeleteUser({ id: receiver._id, type: "receivers" })
      }
    >
      DELETE
    </Button>
  </TableCell>

  {/* ACCEPT / REJECT COLUMN */}
  <TableCell align="center">
    {receiver.requestStatus === "pending" ? (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px"
        }}
      >
        <Button
          color="success"
          variant="contained"
          size="small"
          onClick={async () => {
            await axios.put(
              `http://localhost:3000/request/${receiver._id}/accepted`
            );
            window.location.reload();
          }}
        >
          ACCEPT
        </Button>

        <Button
          color="error"
          variant="contained"
          size="small"
          onClick={async () => {
            await axios.put(
              `http://localhost:3000/request/${receiver._id}/rejected`
            );
            window.location.reload();
          }}
        >
          REJECT
        </Button>
      </div>
    ) : (
      <span style={{ color: "gray" }}>—</span>
    )}
  </TableCell>
</TableRow>

            ))}
          </TableBody>
        </Table>
      </TableContainer>

     

      <br /><br /><br />
    </div>
  );
};

export default Admin;
