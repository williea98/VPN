// server/index.ts
import express from "express";
var app = express();
app.get("/", (req, res) => {
  res.send("Hello from VPN server!");
});
var port = process.env.PORT || 3e3;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
