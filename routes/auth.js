const express = require("express");
const {
  handleLogin,
  handleSignUp,
  handleDeleteAcc,
  handleUpdateAcc,
} = require("../controllers/auth");
const router = express.Router();

// router.route("/", (req, res) => {});
router
  .route("/")
  .get(handleLogin)
  .put(handleUpdateAcc)
  .delete(handleDeleteAcc)
  .post(handleSignUp);

module.exports = router;
