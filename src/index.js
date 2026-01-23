import "dotenv/config";
import express from "express";
import routes from "./routes/users.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import sequelize from "./config/sequelize.js";

const app = express();

app.use(express.json());
app.use(routes);
app.use(errorHandler);

// ...
await sequelize.sync(); // Cria tabelas se não existirem

app.listen(process.env.PORT_HOST, () => {
  console.log(`🚀 Server running on port ${process.env.PORT_HOST}`);
});

// Global configuration of Node.js to capture unhandled Promise rejections
// and log asynchronous errors
process.on("unhandledRejection", (err) => {
  console.error("Rejeição não tratada:", err.message);
});
