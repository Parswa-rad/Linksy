const express = require("express");
const controller = require("../controllers/redirectLink");

const router = express.Router();

router.get("/:shortLink", controller.redirectLink);

module.exports = router;
