import User from "../models/user.js";
import { logger } from "../infra/logger.js";

export async function createUserRepository(data) {
  try {
    const user = await User.create(data);
    return user.toJSON();
  } catch (error) {
    logger.error(error, "Error in createUser repository");
    throw error;
  }
}
