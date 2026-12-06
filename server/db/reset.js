import { spawnSync } from "node:child_process";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("Укажи DATABASE_URL в server/.env");
  process.exit(1);
}

const database = new URL(connectionString);
const result = spawnSync(process.env.PSQL_PATH || "psql", [
  "-X", "-v", "ON_ERROR_STOP=1", "--single-transaction",
  "-f", "db/schema.sql", "-f", "db/seed.sql"
], {
  env: {
    ...process.env,
    PGHOST: database.hostname,
    PGPORT: database.port || "5432",
    PGDATABASE: decodeURIComponent(database.pathname.slice(1)),
    PGUSER: decodeURIComponent(database.username),
    PGPASSWORD: decodeURIComponent(database.password),
    PGCLIENTENCODING: "UTF8"
  },
  stdio: "inherit"
});

if (result.error) {
  console.error("Не удалось запустить psql. Проверь PATH или PSQL_PATH в server/.env.");
}
process.exitCode = result.status ?? 1;
