import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import { logger } from "../infra/logger.js";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
  },
);

try {
  await sequelize.authenticate();
  logger.info("Connection has been established successfully.");
} catch (error) {
  logger.error(error, "Unable to connect to the database");
}

export default sequelize;
