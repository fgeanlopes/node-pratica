import { createUserRepository } from "../repository/user.js";

export function createUserService(data) {
  if (!data.name) {
    throw new Error("Name is required");
  }

  const user = createUserRepository(data);
  return {
    ...user,
    message: "Usuário criado com sucesso",
  };
}
