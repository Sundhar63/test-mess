import { Client } from 'pg';

const c = new Client({ user: 'leo', password: 'leo', database: 'mess' });

await c.connect();
console.log('Connected to PostgreSQL');

// Create reductions table
await c.query(`
  CREATE TABLE IF NOT EXISTS reductions (
    id             SERIAL PRIMARY KEY,
    student_name   VARCHAR(100) NOT NULL,
    roll_no        VARCHAR(50) NOT NULL,
    hostel_name    VARCHAR(100) NOT NULL,
    course_year    VARCHAR(50) NOT NULL,
    from_date      DATE NOT NULL,
    to_date        DATE NOT NULL,
    reduction_type VARCHAR(50) NOT NULL,
    status         VARCHAR(50) DEFAULT 'pending',
    created_at     TIMESTAMP DEFAULT NOW()
  )
`);
console.log('✅ reductions table ready');

await c.end();
console.log('Done.');
