import { readFile } from "node:fs/promises";
import { pool } from "./pool.ts";

try {
  const schema = await readFile(new URL("./schema.sql", import.meta.url), "utf8");
  const seed = await readFile(new URL("./seed.sql", import.meta.url), "utf8");
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    await client.query(schema);
    await client.query(seed);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
} catch (error) {
  console.error("Не удалось сбросить учебную базу.", error.code ?? "");
  process.exitCode = 1;
} finally {
  await pool.end();
}
