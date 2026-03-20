const express = require("express");
const path = require("path");
const cors = require("cors");
const helmet = require("helmet");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./docs/swagger");
const routes = require("./routes/v1");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(process.cwd(), "public")));

const pageRoutes = {
  "/": "index.html",
  "/register": "register.html",
  "/login": "login.html",
  "/dashboard": "dashboard.html",
  "/tasks": "tasks.html",
  "/task-form": "task-form.html",
  "/admin": "admin.html",
};

Object.entries(pageRoutes).forEach(([route, file]) => {
  app.get(route, (req, res) => {
    res.sendFile(path.join(process.cwd(), "public", file));
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy.",
  });
});

app.use("/api/v1", routes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use((req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "index.html"));
});

app.use(errorHandler);

module.exports = app;
