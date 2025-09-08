const express = require("express");
const {
  handleLogin,
  handleSignUp,
  handleDeleteAcc,
  handleUpdateAcc,
} = require("../controllers/auth");
const router = express.Router();

// router.route("/", (req, res) => {});
router.post("/login", handleLogin);
router
  .route("/")
  .put(handleUpdateAcc)
  .delete(handleDeleteAcc)
  .post(handleSignUp);

module.exports = router;
