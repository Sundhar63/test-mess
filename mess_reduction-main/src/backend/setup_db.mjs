import { Client } from 'pg';

const c = new Client({ user: 'leo', password: 'leo', database: 'mess' });

await c.connect();
console.log('Connected to PostgreSQL');

// Check existing tables
const existing = await c.query(
  "SELECT table_name FROM information_schema.tables WHERE table_schema='public'"
);
console.log('Existing tables:', existing.rows.map(r => r.table_name));

// Create users table
await c.query(`
  CREATE TABLE IF NOT EXISTS users (
    id         SERIAL PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
  )
`);
console.log('✅ users table ready');

// Create caretakers table
await c.query(`
  CREATE TABLE IF NOT EXISTS caretakers (
    id         SERIAL PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
  )
`);
console.log('✅ caretakers table ready');

await c.end();
console.log('Done.');
