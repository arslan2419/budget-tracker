const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

const handleRefreshToken = async (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt)
    return res.status(401).json({ message: "No Cookies found!" });
  console.log("cookies?.jwt ", cookies?.jwt);
  const refreshToken = cookies.jwt;
  const foundUser = await User.findOne({ refreshToken }).exec();
  if (!foundUser) return res.status(401).json({ message: "No User found!" });

  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decode) => {
    if (err || foundUser.username != decode.username) {
      return res.status(401).json({ message: err });
    }

    const accessToken = jwt.sign(
      {
        username: decode.username,
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "100s" }
    );
    res.status(200).json({ message: accessToken });
  });
};

module.exports = handleRefreshToken;
