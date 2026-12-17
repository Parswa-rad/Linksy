const express = require("express");
const bodyParser = require("body-parser");
const helmet = require("helmet");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(
  helmet({
    contentSecurityPolicy: false,
  }),
);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded());

module.exports = app;
