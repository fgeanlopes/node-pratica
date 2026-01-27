import { z } from "zod";

/**
 * String obrigatória:
 * - remove espaços
 * - não aceita vazio
 */
const requiredString = (label) =>
  z.string().trim().min(1, `${label} é obrigatório`);

/**
 * Número que chega como string:
 * - aceita apenas dígitos
 * - converte para number
 */
const numberFromString = (label) =>
  z
    .string()
    .trim()
    .regex(/^\d+$/, `${label} deve conter apenas números`)
    .transform((v) => Number(v));

export { requiredString, numberFromString };
