const express = require("express");
const bodyParser = require("body-parser");
const helmet = require("helmet");
const cors = require("cors");
const linkRouter = require("./routes/link");
const redirectRouter = require("./routes/redirect");

const app = express();

app.use(cors());
app.use(
  helmet({
    contentSecurityPolicy: false,
  }),
);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded());

// Routes
app.use("/api/links", linkRouter);
app.use("/", redirectRouter);

module.exports = app;
