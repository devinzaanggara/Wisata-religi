const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Tambahkan root endpoint
app.get("/", (req, res) => {
  res.json({ 
    message: "Backend running!",
    endpoints: ["/api/test"]
  });
});

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend nyambung 🔥" });
});

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Backend jalan di http://localhost:${PORT}`);
});