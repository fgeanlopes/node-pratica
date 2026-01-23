import { UniqueConstraintError, ValidationError } from "sequelize";

/**
 * Determina o status HTTP apropriado baseado no tipo de erro
 * @param {Error} error - O erro a ser analisado
 * @returns {number} - O código de status HTTP
 */
export function getErrorStatus(error) {
  // Erro de chave única (email duplicado, etc)
  if (error instanceof UniqueConstraintError) {
    return 409; // Conflict
  }

  // Erro de validação do Sequelize
  if (error instanceof ValidationError) {
    return 422; // Unprocessable Entity
  }

  // Erro de conexão do banco de dados
  if (error.name === "SequelizeConnectionError") {
    return 503; // Service Unavailable
  }

  // Erro padrão do servidor
  return 500; // Internal Server Error
}

/**
 * Formata a mensagem de erro para o usuário
 * @param {Error} error - O erro a ser formatado
 * @returns {string} - Mensagem formatada
 */
export function getErrorMessage(error) {
  if (error instanceof UniqueConstraintError) {
    const field = error.errors[0]?.path || "campo";
    return `${field} já está em uso`;
  }

  if (error instanceof ValidationError) {
    return error.errors.map((e) => e.message).join(", ");
  }

  return error.message || "Erro ao processar requisição";
}
