import { ZodError } from "zod";
import { logger } from "../infra/logger.js";

export function validadeSchema(schema) {
  return (req, res, next) => {
    console.log("Middleware validadeSchema chamado"); // Adicione isto
    try {
      req.body = schema.parse(req.body);
      next(); // Continues to the next middleware or route
    } catch (error) {
      logger.info(
        "Validation error in validadeSchema middleware",
        error.issues,
      );
      logger.error(error, "Error in validadeSchema middleware");

      if (error instanceof ZodError) {
        console.log("ZodError issues:", error.issues);
        return res.status(400).json({
          errors: error.issues.map((issue) => ({
            name: issue.path[0],
            message: issue.message,
          })),
        });
      }

      // Other errors (e.g.: malformed JSON)
      return res.status(400).json({ error: error });
    }
  };
}
