import { Router } from "express";
import { validadeSchema } from "../middlewares/ValidadeSchema.js";
import { createVehicleSchema } from "../validation/schemas/vehicle.js";
import { createVehicle } from "../controllers/vehicle.js";

const router = Router();

router.post("/", validadeSchema(createVehicleSchema), createVehicle);

export default router;
