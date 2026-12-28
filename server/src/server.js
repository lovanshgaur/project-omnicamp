const express = require("express");
const app = express();

const path = require("path");

const PORT = 1603;

const assetsPath = path.join(__dirname, "../../assets");
app.use("/assets", express.static(assetsPath));

app.use(express.json()); // use json data in app

// Routes
const userRoutes = require("./routes/userRoutes.js");
app.use("/", userRoutes);


app.listen(PORT, () => {
  console.log(`OmniCamp TrailHead init at: ${PORT}`);
});
