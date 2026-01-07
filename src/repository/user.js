import db from '../config/initDatabase.js';

// Repository para criar usuário
export function createUserRepository(data) {
  const {name, email, phone, address} = data;
  const stmt = db.prepare('INSERT INTO users (name, email, phone, address) VALUES (?, ?, ?, ?)');
  const result = stmt.run(name, email, phone, address);
  
  return {
    id: result.lastInsertRowid,
    name,
    email,
    phone,
    address
  };
}

export { db };
