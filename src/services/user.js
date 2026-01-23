import { createUserRepository } from "../repository/user.js";

export async function createUserService(data) {
  await createUserRepository(data);
  return {
    message: "Usuário criado com sucesso",
  };
}
