require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

// Middlewares
const responseFormat = require("./src/middlewares/responseFormat");
const notFoundHandler = require("./src/middlewares/notFoundHandler");
const exceptionHandler = require("./src/middlewares/exceptionHandler");
const { apiRateLimiter } = require("./src/middlewares/rateLimiter");

app.use(cors());

app.use(express.json());

app.use(responseFormat);

app.use(apiRateLimiter);

app.get("/test-success", (req, res) => {
  res.success({ message: "Hello World" });
});

app.get("/test-error", (req, res, next) => {
  try {
    throw new Error("Test exception");
  } catch (err) {
    next(err);
  }
});

const authRoutes = require("./src/routes/auth.route");
const taskRoutes = require("./src/routes/task.route");
const postRoutes = require("./src/routes/post.route");
const conversationRoutes = require("./src/routes/conversations.route");
const userRoutes = require("./src/routes/users.route");

app.get("/api", (req, res) => {
  res.success({ message: "Welcome to the API" });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/conversations", conversationRoutes);
app.use("/api/users", userRoutes);

// serve static pages from /pages
app.use("/pages", express.static("pages"));

app.get("/pages", (req, res) => {
  res.sendFile(path.resolve("pages/index.html"));
});

app.get("/", (req, res) => {
  res.sendFile(path.resolve("pages/index.html"));
});

app.use(notFoundHandler);
app.use(exceptionHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
