import Database from "better-sqlite3";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Cria o banco de dados na raiz do projeto
const dbPath = join(__dirname, "../../database.db");
const db = new Database(dbPath, { verbose: console.log });

// Habilita foreign keys
db.pragma("foreign_keys = ON");

// console.log('✅ Conectado ao SQLite');

export default db;
