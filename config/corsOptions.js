const allowedOrigins = [
  "https://localhost:5090",
  "http://localhost:5090",
  "https://localhost:5173",
  "http://localhost:5173",
  "https://localhost:3500",
  "http://localhost:3500",
];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  optionsSuccessStatus: 200,
};

module.exports = corsOptions;
