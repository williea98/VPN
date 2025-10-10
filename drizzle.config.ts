import { defineConfig } from 'drizzle-kit';

// Use NETLIFY_DATABASE_URL for Netlify, fallback to DATABASE_URL for local/dev
const databaseUrl = process.env.NETLIFY_DATABASE_URL || process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error('A database URL must be provided via NETLIFY_DATABASE_URL or DATABASE_URL');
}

export default defineConfig({
    dialect: 'postgresql',
    dbCredentials: {
        url: databaseUrl,
    },
    schema: './db/schema.ts',
    /**
     * Never edit the migrations directly, only use drizzle.
     * Use the package.json scripts "db:generate" and "db:migrate" to handle this.
     */
    out: './migrations',
});