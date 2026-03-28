import express from "express";

const app = express();

// Use JSON middleware
app.use(express.json());

// GET route that returns a short message
app.get("/", (req, res) => {
  res.json({ message: "Hello, World!" });
});

const PORT = 8000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
