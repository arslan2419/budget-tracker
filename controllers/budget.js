const BudgetList = require("../models/bugdetModel");
const User = require("../models/userModel");

const handleGetBudgetList = async (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt)
    return res.status(401).json({ message: "No Cookies Found!" });

  const refreshToken = cookies.jwt;
  if (!refreshToken)
    return res.status(401).json({ message: "No Refresh Token Found!" });

  const foundUser = await User.findOne({ refreshToken }).exec();
  if (!foundUser)
    return res.status(400).json({ message: "Fields are Required is Required" });

  try {
    const allBugetItem = await BudgetList.find({
      userId: foundUser?._id,
    });
    res.status(200).json({ message: allBugetItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
  // res.status(200).json({ message: "Budget List route working" });
};

const handleAddBudgetItem = async (req, res) => {
  // console.log('req.body ', req.body)
  const cookies = req.cookies;
  if (!cookies?.jwt)
    return res.status(401).json({ message: "No Cookies Found!" });

  const refreshToken = cookies.jwt;
  if (!refreshToken)
    return res.status(401).json({ message: "No Refresh Token Found!" });

  const foundUser = await User.findOne({ refreshToken }).exec();
  if (!foundUser)
    return res.status(400).json({ message: "Fields are Required is Required" });

  const { budgetPrice, budgetCategoryId, description } = req.body;
  if (!budgetPrice || !budgetCategoryId || !description)
    return res
      .status(400)
      .json({ message: "Please check all fields before submitting requests!" });

  try {
    const createPayload = {
      budgetPrice,
      budgetCategoryId,
      userId: foundUser?._id,
      description,
    };

    const created = await BudgetList.create(createPayload);
    if (created) res.status(200).json({ message: created });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

  // res.status(200).json({ message: "Budget Item route working" });
};

const handleDeleteBudgetItem = async (req, res) => {
  const { id } = req.body;
  if (!id) {
    return res.status(400).json({ message: "Id is required to delete!" });
  }

  try {
    const idFound = await BudgetList.findOne({ _id: id }).exec();
    if (!idFound)
      return res
        .status(401)
        .json({ message: `Item with id ${id} is not found` });

    const deletedItem = await BudgetList.deleteOne({ _id: id }).exec();
    if (deletedItem)
      res.status(200).json({ message: `Item with id ${id} is deleted!` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

  // res.status(200).json({ message: "Budget Item Delete route working" });
};

const handleUpdateBudgetItem = async (req, res) => {
  const { id, budgetPrice, description, budgetCategoryId } = req.body;
  if (!id || !budgetPrice || !budgetCategoryId || !description)
    return res.status(400).json({ message: "Fields are Required!" });

  try {
    const idFound = await BudgetList.findOne({ _id: id }).exec();
    if (!idFound)
      return res
        .status(401)
        .json({ message: `Budget Item with id ${id} is not found` });

    const updatedPayload = {
      budgetPrice,
      description,
      budgetCategoryId,
    };
    const updatedItem = await BudgetList.findByIdAndUpdate(
      { _id: id },
      updatedPayload
      //   { new: true }
    );
    if (updatedItem) {
      res
        .status(200)
        .json({ message: `Budget Item with id ${id} is updated!` });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
  // res.status(200).json({ message: "Budget Item route working" });
};

module.exports = {
  handleAddBudgetItem,
  handleGetBudgetList,
  handleDeleteBudgetItem,
  handleUpdateBudgetItem,
};
