const User = require("../models/userModel");

const handleLogout = async (req, res) => {
  const cookies = req.cookies;
  if (!cookies) return res.status(401).json({ message: "No Cookies Found!" });

  const refreshToken = cookies.jwt;
  if (!refreshToken)
    return res.status(401).json({ message: "No Refresh Token Found!" });

  const foundUser = await User.findOne({ refreshToken }).exec();
  if (!foundUser) {
    res.clearCookie("jwt", { httpOnly: true, sameSite: "None", secure: true });
    return res.status(401).json({ message: "No User Found!" });
  }

  foundUser.refreshToken = "";
  const result = await foundUser.save();
  //   console.log(result);

  res.clearCookie("jwt", { httpOnly: true, sameSite: "None", secure: true });
  return res.status(204).json({ message: "User is Logout successfully!" });
};

module.exports = handleLogout;
