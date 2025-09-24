const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// In-memory complaints storage
let complaints = [];

// GET all complaints
app.get("/complaints", (req, res) => {
  res.json(complaints);
});

// POST a new complaint
app.post("/complaints", (req, res) => {
  const { id, citizenName, isAnonymous, description, location, status, reportType } = req.body;

  const newComplaint = {
    id,
    citizenName: citizenName || "Anonymous",
    isAnonymous: isAnonymous ?? true,
    description,
    location,
    status: status || "not-completed",
    reportCount: 1,
    priority: "medium",
    createdAt: new Date().toISOString().split("T")[0],
    reportType,
  };

  complaints.push(newComplaint);

  res.json({ message: "Complaint submitted", complaint: newComplaint });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
