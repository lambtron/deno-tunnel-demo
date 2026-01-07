import { Pool } from "npm:pg";

const DATABASE_URL = Deno.env.get("DATABASE_URL");

console.log(DATABASE_URL);

// No arguments needed - the library reads connection details from environment variables automatically
const pool = new Pool({
  connectionString: DATABASE_URL,
});

Deno.serve(async () => {
  // Use the database
  const result = await pool.query("SELECT * FROM greetings");

  return new Response(JSON.stringify(result.rows), {
    headers: { "content-type": "application/json" },
  });
});
