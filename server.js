require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const corsOptions = require("./config/corsOptions");
const credentials = require("./middleware/credentials");
const connectDB = require("./config/dbConfig");
const mongoose = require("mongoose");
const verifyJWT = require("./middleware/verifyJWT");

const app = express();
const PORT = 3500;
connectDB();
// console.log('process.env.DATABASE_URI ', process.env.DATABASE_URI)
app.use(credentials);
app.use(cors(corsOptions));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// app.use("/", (req, res) => {
//   return res.status(200).json({ message: "Here is Budget Tracker!" });
// });

app.use("/auth", require("./routes/auth"));
app.use("/refresh", require("./routes/refresh"));
app.use("/logout", require("./routes/logout"));
// app.use(verifyJWT);
app.use("/budget", require("./routes/budget"));
app.use("/fiter_budget", require("./routes/filterBudget"));
app.use("/export_budget", require("./routes/exportBudget"));
app.use("/fiter_category", require("./routes/filterCategory"));
app.use("/budget_category", require("./routes/budgetCategory"));

app.all("/{*any}", (req, res, next) => {
  res.status(404).type("text").send("Page not found");
  next();
});
mongoose.connection.once("open", () => {
  // console.log("connnection created with db");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});

mongoose.connection.on("error", (err) => {
  console.error("Database connection error:", err);
});
