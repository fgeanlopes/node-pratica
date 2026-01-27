import { logger } from "../infra/logger.js";
// import { createUserService } from "../services/user.js";
import { getErrorStatus, getErrorMessage } from "../utils/errorHandler.js";

export async function createVehicle(req, res) {
  try {
    const data = req.body;
    logger.info("Creating vehicle with data:", data);
    // const result = await createVehicleService(data);
    return res.status(201).json(result);
  } catch (error) {
    logger.error(error, "Error in createVehicle controller");
    const status = getErrorStatus(error);
    const message = getErrorMessage(error);
    return res.status(status).json({ error: message });
  }
}
