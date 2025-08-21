const express = require("express");
const {
  handleGetBudgetList,
  handleUpdateBudgetItem,
  handleDeleteBudgetItem,
  handleAddBudgetItem,
} = require("../controllers/budget");
const router = express.Router();

router
  .route("/")
  .get(handleGetBudgetList)
  .put(handleUpdateBudgetItem)
  .delete(handleDeleteBudgetItem)
  .post(handleAddBudgetItem);

module.exports = router;
