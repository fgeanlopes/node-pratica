import { createUserRepository } from "../repository/user.js";

export function createUserService(data) {
  const user = createUserRepository(data);
  return {
    ...user,
    message: "Usuário criado com sucesso",
  };
}
