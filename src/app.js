const express = require("express");

const app = express();

app.use("/test", (req, res) => {
  res.send("testing");
});

app.use("/", (req, res) => {
  res.send("from dashboard");
});

app.listen(1234);
