const normalizePlate = (value) =>
  value
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");

export { normalizePlate };
