import { Client } from 'pg';

const c = new Client({ user: 'leo', password: 'leo', database: 'mess' });

await c.connect();
console.log('Connected to PostgreSQL');

// Drop tables to start fresh
await c.query(`DROP TABLE IF EXISTS users`);
await c.query(`DROP TABLE IF EXISTS caretakers`);
console.log('Dropped existing tables');

// Create users table
await c.query(`
  CREATE TABLE users (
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
  CREATE TABLE caretakers (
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
