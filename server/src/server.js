const express = require("express");
const app = express();

const path = require("path");
require("dotenv").config();

const PORT = process.env.PORT || 3000;

const assetsPath = path.join(__dirname, "../../assets");
app.use("/assets", express.static(assetsPath));

app.use(express.json()); // use json data in app

// Configure Database
const connectDB = require("./config/db.js");
connectDB();
// Routes
const userRoutes = require("./routes/userRoutes.js");
app.use("/", userRoutes);

app.listen(PORT, () => {
  console.log(`OmniCamp TrailHead init at: ${PORT}`);
});
