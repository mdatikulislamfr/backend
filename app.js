const express = require("express");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
global.root = __dirname;
const xss = require("xss-clean");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const compression = require("compression");
const corsConfig = require("./config/cors");
const { appLimiter } = require("./app/utils/rateLimit");
const appSetting = require("./app/middleware/appSetting");

const app = express();
app.set('trust proxy', 1);

// Security
app.use(helmet());
app.use(compression());
app.use(corsConfig());
app.use(appLimiter);
// app.use(xss());

// Core
app.disable("x-powered-by");
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use("/", appSetting);
// API
app.use("/api/", (req, res, next) => {
  res.setHeader('Content-Type', 'application/json');
  res.success = (message, data = {}) => {
    res.status(200).json({ error: false, message, data });
  };
  res.error = (message, data = {}) => {
    res.status(400).json({ error: true, message, data });
  };
  next();
});
app.use("/api", require("./routes/api"));

// Health check
app.get("/health", (_, res) => res.json({ status: "ok" }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.error(err.toString());
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port http://localhost:${process.env.PORT || 3000}`);
});
