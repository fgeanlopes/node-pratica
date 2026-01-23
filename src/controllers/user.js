import { logger } from "../infra/logger.js";
import { createUserService } from "../services/user.js";

export async function createUser(req, res) {
  try {
    const data = req.body;
    const result = await createUserService(data);
    return res.status(201).json(result);
  } catch (error) {
    logger.error(error, "Error in createUser controller");
    return res.status(403).json({ error: error.message });
  }
}
