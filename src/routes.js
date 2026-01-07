import { Router } from "express"
import { createUser } from "./controllers/user.js"

const router = Router()

router.post("/new-users", createUser)

router.get("/", (req, res) => {
  res.json({ message: "Hello" });
});



export default router
