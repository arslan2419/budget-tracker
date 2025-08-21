const express = require("express");
const {
  getAllCategory,
  updateExistingCategory,
  deleteExistingCategory,
  createNewCategory,
} = require("../controllers/budgetCategory");

const router = express.Router();

// router.route("/", (req, res) => {});
router
  .route("/")
  .get(getAllCategory)
  .put(updateExistingCategory)
  .delete(deleteExistingCategory)
  .post(createNewCategory);

module.exports = router;
