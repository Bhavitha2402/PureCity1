const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Dummy data storage (like a mini database for now)
let complaints = [];

// API route: Get all complaints
app.get("/complaints", (req, res) => {
  res.json(complaints);
});

// API route: Add a new complaint
app.post("/complaints", (req, res) => {
  const { id, description, location, status } = req.body;
  const newComplaint = { id, description, location, status };
  complaints.push(newComplaint);
  res.json({ message: "Complaint added successfully", complaint: newComplaint });
});

// API route: Update complaint status
app.put("/complaints/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const complaint = complaints.find((c) => c.id === id);
  if (complaint) {
    complaint.status = status;
    res.json({ message: "Status updated", complaint });
  } else {
    res.status(404).json({ message: "Complaint not found" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
