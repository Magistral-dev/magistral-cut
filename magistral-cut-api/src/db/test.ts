import { sql } from "drizzle-orm";
import { db, client } from "./index";

try {
  const result = await db.execute(sql`SELECT NOW() AS server_time`);

  console.log("Connexion PostgreSQL réussie !");
  console.log(result);
} catch (error) {
  console.error("Erreur de connexion :", error);
  process.exitCode = 1;
} finally {
  await client.end();
}