import { database } from "./src/database/index.js";

async function checkTables() {
  try {
    const result = await database.raw("SHOW TABLES");
    console.log(result[0]); 
  } catch (err) {
    console.error("Error checking tables:", err);
  } finally {
    await database.destroy();
  }
}

checkTables();