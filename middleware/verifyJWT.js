const jwt = require("jsonwebtoken");

const verifyJWT = (req, res, next) => {
  const authHeader = req?.headers?.authorization || req?.headers?.Authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not Authorized" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Not Authorized" });

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
    console.log('err from verify jwt ', err)
    if (err) return res.status(401).json({ message: err?.message || "Unauthorized" });
    req.user = decoded.username;
    next();
  });
};

module.exports = verifyJWT;