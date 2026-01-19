import { Router } from "express";
import { createUser } from "../controllers/user.js";
import { validadeSchema } from "../middlewares/ValidadeSchema.js";
import { createUserSchema } from "../schemas/user.js";

const router = Router();

router.post("/new-users", validadeSchema(createUserSchema), createUser);

router.get("/", (req, res) => {
  res.json({ message: "Hello" });
});

export default router;
