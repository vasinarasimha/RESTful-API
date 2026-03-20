const fs = require("fs");
const path = require("path");
const os = require("os");
const { Sequelize } = require("sequelize");

const dataDir = path.join(process.cwd(), "data");
const defaultStorage = path.join(os.tmpdir(), "restful-api-assignment.sqlite");
const storagePath = process.env.DB_STORAGE || defaultStorage;

if (!process.env.DB_STORAGE && !fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const storageDir = path.dirname(storagePath);

if (!fs.existsSync(storageDir)) {
  fs.mkdirSync(storageDir, { recursive: true });
}

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: storagePath,
  logging: false,
});

module.exports = sequelize;
