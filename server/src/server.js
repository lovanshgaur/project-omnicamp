const express = require("express");
const path = require("path");
const app = express();

const PORT = 1603;
const assetsPath = path.join(__dirname, "../../assets");
console.log(assetsPath);
app.use("/assets", express.static(assetsPath));

app.get("/", (req, res) => {
  res.send("OmniCamp TrailHead Starts Here!!");
});
app.post("/", (req, res) => {
    res.send("Sent Post at OmniCamp TrailHead")
});
app.listen(PORT, () => {
  console.log(`OmniCamp TrailHead init at: ${PORT}`);
});
