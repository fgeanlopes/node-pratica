export const logger = {
  info(message, meta) {
    console.log("[INFO]", message, meta ?? "");
  },

  error(error, context = "") {
    console.error("[ERROR]", context);
    console.error(error.message);
    console.error(error.stack);
  },
};
