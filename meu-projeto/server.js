require("dotenv").config();
const express = require("express");
const app = express();

const authRoutes = require("./routes/authRoutes");

app.use(express.json());
app.use("/api", authRoutes);

app.get("/", (req, res) => {
  res.send("Servidor funcionando 🚀");
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});