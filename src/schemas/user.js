import { z } from "zod";

const userSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Telefone deve ter pelo menos 10 caracteres"),
  password: z.string().min(8, "Senha deve ter pelo menos 8 caracteres"),
});

const createUserSchema = userSchema;

const updateUserSchema = userSchema.partial().extend({
  id: z.number(),
});

export { userSchema, createUserSchema, updateUserSchema };
