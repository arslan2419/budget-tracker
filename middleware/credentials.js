const allowedOrigins = [
  "https://localhost:5090",
  "http://localhost:5090",
  "https://localhost:3500",
  "http://localhost:3500",
];

const credentials = (req, res, next) => {
  const origin = req?.headers?.origin;
  if (allowedOrigins.includes(origin)) {
    res.header("Access-Control-Allow-Credentials", true);
  }
  next();
};

module.exports = credentials;
