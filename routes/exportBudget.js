const express = require("express");
const router = express.Router();
const exportBudgetAs = require("../controllers/exportBudget");

router.route("/").get(exportBudgetAs);

module.exports = router;
