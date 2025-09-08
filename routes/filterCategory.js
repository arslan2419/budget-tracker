const express = require("express");
const router = express.Router();
const getFilterBudgetCategory = require("../controllers/filterCategory");

router.route("/").get(getFilterBudgetCategory);
module.exports = router;
