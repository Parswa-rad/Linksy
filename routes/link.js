const express = require("express");
const controller = require("../controllers/link");

const router = express.Router();

router.route("/").post(controller.createShortLink);

router.route("/link").post(controller.getOriginLink);

module.exports = router;
