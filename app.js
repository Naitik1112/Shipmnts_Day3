const path = require("path");
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");

const AppError = require("./utils/appError");
// const userRouter = require('./routes/userRoutes');

const app = express();

// Set security HTTP headers
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

const corsOptions = {
  origin: [process.env.BACKEND_URL, process.env.FRONTEND_URL],
  credentials: true,
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

app.set("trust proxy", 1);

// 1) MIDDLEWARES
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use(express.json());

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  // console.log(req.headers);
  next();
});

// 3) ROUTES
// app.use('/api/v1/users', userRouter);

// 4) 404 Handler
app.all("*", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// 5) Global Error Handling Middleware

module.exports = app;
