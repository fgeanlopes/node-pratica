import "dotenv/config";
import express from "express";
import routes from "./routes/index.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import sequelize from "./config/sequelize.js";
import { logger } from "./infra/logger.js";

const app = express();

app.use(express.json());
app.use("/api/v1", routes);
app.use(errorHandler);

// Global health check (fora do /api)
app.get("/health", (req, res) => res.json({ message: "Hello word backender" }));

// ...
await sequelize.sync(); // Cria tabelas se não existirem

app.listen(process.env.PORT_HOST, () => {
  logger.info(`Server running on port ${process.env.PORT_HOST}`);
});

// Global configuration of Node.js to capture unhandled Promise rejections
// and log asynchronous errors
process.on("unhandledRejection", (err) => {
  logger.error("Rejeição não tratada:", err.message);
});
