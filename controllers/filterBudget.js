const User = require("../models/userModel");
const Budget = require("../models/bugdetModel");

const getFilterBudget = async (req, res) => {
  const cookies = req.cookies;
  const { filterBy } = req.query; // Changed from req.body to req.query

  if (!cookies?.jwt)
    return res.status(401).json({ message: "No Cookies Found!" });

  const refreshToken = cookies.jwt;
  if (!refreshToken)
    return res.status(401).json({ message: "No Refresh Token Found!" });

  const foundUser = await User.findOne({ refreshToken }).exec();
  if (!foundUser) return res.status(400).json({ message: "User not found" });

  try {
    let startDate, endDate;
    const now = new Date();

    // Set date range based on filterBy parameter
    switch (filterBy) {
      case "w": // Weekly - last 7 days
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        endDate = now;
        break;
      case "m": // Monthly - last 30 days
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        endDate = now;
        break;
      case "d": // Daily - today only
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        endDate = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate() + 1
        );
        break;
      default:
        return res
          .status(400)
          .json({
            message:
              "Invalid filterBy parameter. Use 'w' for weekly, 'm' for monthly, or 'd' for daily",
          });
    }

    // Find budgets within the date range for the specific user
    const filteredBudgets = await Budget.find({
      userId: foundUser._id,
      createdAt: {
        $gte: startDate,
        $lte: endDate,
      },
    }).sort({ createdAt: -1 }); // Sort by newest first

    // Calculate total budget amount for the filtered period
    const totalAmount = filteredBudgets.reduce(
      (sum, budget) => sum + budget.budgetPrice,
      0
    );

    res.status(200).json({
      message: "Budgets filtered successfully",
      filterBy,
      period: {
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      },
      totalBudgets: filteredBudgets.length,
      totalAmount,
      budgets: filteredBudgets,
    });
  } catch (error) {
    console.error("Error filtering budgets:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = getFilterBudget;
