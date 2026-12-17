const express = require("express");
const controller = require("../controllers/link");

const router = express.Router();

router.route("/").post(controller.createShortLink);

module.exports = router;
