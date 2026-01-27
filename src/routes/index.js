import { Router } from "express";
import usersRoutes from "./users.js";
import vehiclesRoutes from "./vehicle.js";

const router = Router();

// Registra todas as rotas com seus prefixos
router.use("/new-users", usersRoutes);
router.use("/new-vehicles", vehiclesRoutes);

export default router;
