const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

const handleRefreshToken = async (req, res) => {
  const cookies = req.cookies;
  if (!cookies) return res.status(401).json({ message: "No Cookies found!" });

  const refreshToken = cookies.jwt;
  const foundUser = await User.findOne({ refreshToken }).exec();
  if (!foundUser) return res.send(401).json({ message: "No User found!" });

  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRE, (err, decode) => {
    if (err || foundUser.username != decode.username)
      return res.send(401).json({ message: err });

    const accessToken = jwt.sign(
      {
        username: foundUser.username,
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1000s" }
    );
    res.send(200).json({ message: accessToken });
  });
};

module.exports = handleRefreshToken;
