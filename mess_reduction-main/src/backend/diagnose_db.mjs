import { Client } from 'pg';

const c = new Client({ user: 'leo', password: 'leo', database: 'mess' });
await c.connect();

// Show columns of the users table
const cols = await c.query(`
  SELECT column_name, data_type, character_maximum_length, is_nullable
  FROM information_schema.columns
  WHERE table_schema = 'public' AND table_name = 'users'
  ORDER BY ordinal_position
`);
console.log('\n=== users table columns ===');
console.table(cols.rows);

// Show columns of the caretakers table
const ccols = await c.query(`
  SELECT column_name, data_type, character_maximum_length, is_nullable
  FROM information_schema.columns
  WHERE table_schema = 'public' AND table_name = 'caretakers'
  ORDER BY ordinal_position
`);
console.log('\n=== caretakers table columns ===');
console.table(ccols.rows);

// Also print all tables
const tables = await c.query(`
  SELECT table_name FROM information_schema.tables WHERE table_schema='public'
`);
console.log('\n=== All tables ===', tables.rows.map(r => r.table_name));

// Try the exact insert that server.js does
try {
  const r = await c.query(
    `INSERT INTO users(name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email`,
    ['Debug User', 'debug99@test.com', 'debugpass']
  );
  console.log('\n✅ INSERT succeeded:', r.rows[0]);
  // Clean up test row
  await c.query(`DELETE FROM users WHERE email = 'debug99@test.com'`);
} catch (e) {
  console.error('\n❌ INSERT failed:', e.message);
  console.error('Detail:', e.detail);
  console.error('Hint:', e.hint);
}

await c.end();
