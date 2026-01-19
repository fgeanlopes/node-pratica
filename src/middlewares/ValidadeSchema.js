import { ZodError } from "zod";

export function validadeSchema(schema) {
  return (req, res, next) => {
    console.log("Middleware validadeSchema chamado"); // Adicione isto

    try {
      // Validates and "cleans" req.body with the schema
      req.body = schema.parse(req.body);
      next(); // Continues to the next middleware or route
    } catch (error) {
      if (error instanceof ZodError) {
        console.log("ZodError issues:", error.issues);
        return res.status(400).json({
          errors: error.issues.map((issue, index) => ({
            name: issue.path[index],
            message: issue.message,
          })),
        });
      }

      // Other errors (e.g.: malformed JSON)
      return res.status(400).json({ error: error });
    }
  };
}
