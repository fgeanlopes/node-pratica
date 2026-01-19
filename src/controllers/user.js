import { createUserService } from "../services/user.js";

export function createUser(req, res) {
  try {
    const data = req.body;
    const result = createUserService(data);
    return res.status(201).json(result);
  } catch (error) {
    console.log("log controller");
    return res.status(400).json({ error: error.message });
  }
}
