const express = require("express");
const handleRefreshToken = require("../controllers/refresh");
const router = express.Router();

// router.route("/", (req, res) => {});
router.route("/").get(handleRefreshToken);

module.exports = router;
