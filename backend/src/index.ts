import app from './app.js';
import {connectToDatabase} from './db/connection.js';

const PORT = process.env.PORT || 5000;
//connection to database
connectToDatabase().then(()=>{
  app.listen(PORT, ()=> console.log("Connection to DB Successful!\nServer is running on port 5000"))
}).catch((error)=>{
  console.error("Failed to connect to the database:", error);
  process.exit(1); // Exit the process with an error code
})