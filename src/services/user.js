import { createUserRepository } from "../repository/user.js";

export async function createUserService(data) {
  const user = await createUserRepository(data);
  return {
    ...user,
    message: "Usuário criado com sucesso",
  };
}
