const app = require("./app");
const { sequelize } = require("./models");
const { port } = require("./config/env");

const startServer = async () => {
  await sequelize.sync();

  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
    console.log(`Swagger docs available at http://localhost:${port}/api-docs`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
