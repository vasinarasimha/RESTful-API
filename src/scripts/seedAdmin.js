const bcrypt = require("bcryptjs");
const { adminName, adminEmail, adminPassword } = require("../config/env");
const { sequelize, User } = require("../models");

const seed = async () => {
  await sequelize.sync();

  const existingAdmin = await User.scope("withPassword").findOne({
    where: { email: adminEmail },
  });

  if (existingAdmin) {
    console.log(`Admin already exists: ${adminEmail}`);
    process.exit(0);
  }

  const password = await bcrypt.hash(adminPassword, 10);

  await User.create({
    name: adminName,
    email: adminEmail,
    password,
    role: "admin",
  });

  console.log(`Admin created: ${adminEmail}`);
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
