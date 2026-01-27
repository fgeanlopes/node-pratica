import { z } from "zod";
import { requiredString, numberFromString } from "../primitives.js";
import { normalizePlate } from "../../utils/normalizePlate.js";

const vehicleSchema = z.object({
  clientId: requiredString("ID do cliente"),
  brand: requiredString("Marca"),
  model: requiredString("Modelo"),
  year: numberFromString("Ano").refine(
    (year) => year >= 1900 && year <= new Date().getFullYear() + 1,
    "Ano fora do intervalo válido",
  ),
  plate: z
    .string()
    .transform(normalizePlate)
    .pipe(
      z
        .string()
        .length(7, "Placa deve ter 7 caracteres (ex: ABC1234 ou ABC-1234)")
        .regex(/^[A-Z0-9]{7}$/, "Placa inválida. Use apenas letras e números."),
    ),
  mileage: numberFromString("Quilometragem"),
});

const createVehicleSchema = vehicleSchema;
const updateVehicleSchema = vehicleSchema.partial().extend({
  id: z.string(),
});
export { createVehicleSchema, updateVehicleSchema };
