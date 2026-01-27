import { Router } from "express";
import { createUser } from "../controllers/user.js";
import { validadeSchema } from "../middlewares/ValidadeSchema.js";
import { createUserSchema } from "../validation/schemas/user.js";

const router = Router();

router.post("/", validadeSchema(createUserSchema), createUser);

export default router;
