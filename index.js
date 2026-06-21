const express = require("express");
const cors = require("cors");
const phones = require("./phones.json");
const app = express();
const port = 5000;

// Adds headers: Access-Control-Allow-Origin: *
app.use(cors());

app.get("/", (req, res) => {
  res.send("My Phone Server Coming Soon");
});

app.get("/phones", (req, res) => {
  res.send(phones);
});

app.get("/phones/:id", (req, res) => {
  const id = Number(req.params.id);
  const phone = phones.find((p) => p.id === id) || {};
  res.send(phone);
});

app.listen(port, () => {
  console.log(`My Second server port is ${port}`);
});
