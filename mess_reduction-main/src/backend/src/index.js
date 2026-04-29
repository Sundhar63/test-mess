import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
  user: 'leo',
  password: '6372',
  database: 'mess',
  host: '127.0.0.1',
  port: 5432,
});

// the pool will emit an error on behalf of any idle clients
// it contains if a backend error or network partition happens
pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err);
});


// Test the connection on startup
pool.connect()
  .then(client => {
    console.log("PostgreSQL connected successfully.");
    client.release();
  })
  .catch(err => {
    console.error("Connection error:", err.message);
  });

export default pool;
