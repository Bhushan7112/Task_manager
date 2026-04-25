const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://bhushan:1234@cluster0.cj4k7ms.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

  const taskRoutes = require("./routes/taskRoutes");
app.use("/tasks", taskRoutes);