import  { Pool } from "pg"
import dotenv from "dotenv"

dotenv.config()
const db = new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    database:process.env.DB_DATABASE,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT,
    
})

db.on("connect",()=>{console.log("✅ Database connected")})


export default db
// import pg from "pg"
// import dotenv from "dotenv"

// dotenv.config()
// const db = new pg.Client({
//     user:process.env.DB_USER,
//     host:process.env.DB_HOST,
//     database:process.env.DB_DATABASE,
//     password:process.env.DB_PASSWORD,
//     port:process.env.DB_PORT,
    
// })

// db.connect()
//  .then(() => console.log("✅ Database connected"))
//   .catch((err) => console.error("❌ Database connection error:", err));

// export default db