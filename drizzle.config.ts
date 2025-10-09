import { defineConfig } from "drizzle-kit";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  if (process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL is required in production; ensure the database is provisioned");
  } else {
    // eslint-disable-next-line no-console
    console.warn("Warning: DATABASE_URL is not set. Drizzle commands may fail until a database URL is provided.");
  }
}

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
