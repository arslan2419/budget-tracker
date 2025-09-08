const express = require("express");
const router = express.Router();
const getFilterBudget = require("../controllers/filterBudget");

router.route("/").get(getFilterBudget);
module.exports = router;
