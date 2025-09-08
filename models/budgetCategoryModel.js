const mongoose = require("mongoose");

const budgetCategorySchema = new mongoose.Schema(
  {
    id: { type: String, unique: true, index: true, auto: true },
    categoryName: { type: String, required: true },
    userId: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BudgetCategory", budgetCategorySchema);
