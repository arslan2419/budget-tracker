const Budget = require("../models/bugdetModel");
const User = require("../models/userModel");
const PDFDocument = require("pdfkit");

const exportBudgetAs = async (req, res) => {
  const cookies = req.cookies;
  const { exportAs } = req.query; // Changed from req.body to req.query

  //   if (!cookies?.jwt)
  //     return res.status(401).json({ message: "No Cookies Found!" });

  //   const refreshToken = cookies.jwt;
  //   if (!refreshToken)
  //     return res.status(401).json({ message: "No Refresh Token Found!" });

  //   const foundUser = await User.findOne({ refreshToken }).exec();
  //   if (!foundUser) return res.status(400).json({ message: "User not found" });

  try {
    // Set date range based on filterBy parameter
    const userBudgets = await Budget.find({
      //   userId: foundUser._id,
      userId: "689d3fe44d899f1fb305bf2d",
    }).sort({ createdAt: -1 });

    if (!userBudgets || userBudgets.length === 0) {
      return res.status(404).json({ message: "No budgets found for export" });
    }

    switch (exportAs) {
      case "csv": // Weekly - last 7 days
        res.setHeader("Content-Type", "text/csv");
        // res.setHeader(
        //   "Content-Disposition",
        //   `attachment; filename="budgets_${foundUser._id}_${
        //     new Date().toISOString().split("T")[0]
        //   }.csv"`
        // );
        res.setHeader(
          "Content-Disposition",
          `attachment; filename="budgets_689d3fe44d899f1fb305bf2d_${
            new Date().toISOString().split("T")[0]
          }.csv"`
        );

        // Create CSV content
        const csvHeader =
          "ID,Budget Price,Category ID,Description,User ID,Created At,Updated At\n";
        const csvRows = userBudgets
          .map(
            (budget) =>
              `${budget._id || ""},${budget.budgetPrice},${
                budget.budgetCategoryId
              },${budget.description},${budget.userId},${budget.createdAt},${
                budget.updatedAt
              }`
          )
          .join("\n");

        const csvContent = csvHeader + csvRows;
        res.status(200).send(csvContent);

      case "pdf": // Monthly - last 30 days
        const doc = new PDFDocument();

        res.setHeader("Content-Type", "application/pdf");
        // res.setHeader(
        //   "Content-Disposition",
        //   `attachment; filename="budgets_${foundUser._id}_${
        //     new Date().toISOString().split("T")[0]
        //   }.pdf"`
        // );
        res.setHeader(
          "Content-Disposition",
          `attachment; filename="budgets_689d3fe44d899f1fb305bf2d_${
            new Date().toISOString().split("T")[0]
          }.pdf"`
        );

        // Pipe the PDF document to the response
        doc.pipe(res);

        // Add content to PDF
        doc.fontSize(20).text("Budget Report", { align: "center" });
        doc.moveDown();
        doc
          .fontSize(12)
          .text(`Generated on: ${new Date().toLocaleDateString()}`);
        doc.moveDown();

        // Add budget details
        userBudgets.forEach((budget, index) => {
          doc.text(`${index + 1}. Budget: $${budget.budgetPrice}`);
          doc.text(`   Category: ${budget.budgetCategoryId}`);
          doc.text(`   Description: ${budget.description}`);
          doc.text(`   Date: ${budget.createdAt}`);
          doc.text(`   Date: ${budget.updatedAt}`);
          doc.moveDown();
        });

        // Finalize the PDF
        doc.end();
        break;
      default:
        return res.status(400).json({
          message:
            "Invalid exportAs parameter. Use 'csv' for csv, 'pdf' for pdf",
        });
    }
  } catch (error) {
    console.error("Error filtering budgets:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = exportBudgetAs;
