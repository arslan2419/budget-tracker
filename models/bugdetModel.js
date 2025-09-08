const mongoose = require("mongoose");
const BudgetCategory = require("./budgetCategoryModel");

const budgetSchema = new mongoose.Schema(
  {
    id: { type: Number, required: false, unique: true, autoIncrement: true },
    budgetPrice: { type: Number, required: true },
    budgetCategoryId: { type: String, required: true },
    description: { type: String, required: true },
    userId: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BudgetList", budgetSchema);
