require("dotenv").config();
const express = require("express");
const tasksRouter = require("./tasks.router");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running! 🚀");
});

app.use("/api", tasksRouter);

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
