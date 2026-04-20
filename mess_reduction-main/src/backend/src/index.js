import { Client } from 'pg'
 const client = new Client({
  user: 'leo',
  password: 'leo',
  database: 'mess',
})
 client.connect()
.then(()=>{
console.log("postgresSql");
})
.catch((err)=>{
console.log("connection error",err);
});
export default client;
