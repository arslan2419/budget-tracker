const BudgetCategory = require("../models/budgetCategoryModel");
const { v4: uuidv4 } = require("uuid");
const getAllCategory = async (req, res) => {
  try {
    const allCategories = await BudgetCategory.find();
    res.status(200).json({ message: allCategories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createNewCategory = async (req, res) => {
  const { categoryName } = req.body;
  if (!categoryName)
    return res.status(400).json({ message: "Category Name is Required" });

  try {
    const findExisting = await BudgetCategory.findOne({
      categoryName: categoryName,
    }).exec();
    if (findExisting)
      return res
        .status(401)
        .json({ message: "Category Name already Existed!" });

    const createdPayload = {
      id: uuidv4(),
      categoryName: categoryName,
    };

    const newCategory = await BudgetCategory.create(createdPayload);
    res.status(200).json({ message: newCategory });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateExistingCategory = async (req, res) => {
  const { id, categoryName } = req.body;
  if (!id || !categoryName)
    return res
      .status(400)
      .json({ message: "Id and Category Name is Required!" });

  try {
    const idFound = await BudgetCategory.findOne({ _id: id }).exec();
    if (!idFound)
      return res
        .status(401)
        .json({ message: `Category with is ${id} is not found` });

    const updatedPayload = {
      categoryName: categoryName,
    };
    const updatedCat = await BudgetCategory.findByIdAndUpdate(
      { _id: id },
      updatedPayload
      //   { new: true }
    );
    if (updatedCat) {
      res.status(200).json({ message: `Category with id ${id} is updated!` });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteExistingCategory = async (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ message: "Id is required!" });

  try {
    const idFound = await BudgetCategory.findOne({ _id: id }).exec();
    if (!idFound)
      return res
        .status(401)
        .json({ message: `Category with is ${id} is not found` });

    const deletedCat = await BudgetCategory.deleteOne({ _id: id }).exec();
    if (deletedCat)
      res.status(200).json({ message: `Category with id ${id} is deleted!` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
  //   res.status(200).json({ message: "delete existing categories" });
};

module.exports = {
  getAllCategory,
  createNewCategory,
  updateExistingCategory,
  deleteExistingCategory,
};
