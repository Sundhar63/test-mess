import { Client } from 'pg'
 const client = new Client({
  user: 'leo',
  password: 'leo',
  database: 'mess',
})
export default client;
