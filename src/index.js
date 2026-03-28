import express from "express";

import { matchRouter } from "./routes/matches.js";

const app = express();

// Use JSON middleware
app.use(express.json());

// GET route that returns a short message
app.get("/", (req, res) => {
  res.json({ message: "Hello, World!" });
});

// Use the matches router
app.use("/matches", matchRouter);

const PORT = 8000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
