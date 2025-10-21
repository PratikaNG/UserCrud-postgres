import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import db from "./src/dbConfig/dbconf.js"
import userRouter from "./src/routes/userRoutes.js"
import errorHandler from "./src/middlewares/errorHandler.js"
import createUserTable from "./src/data/usersTable.js"
dotenv.config({path:".env"})

const app = express()
const port = process.env.PORT || 3001;

// middlewares
app.use(cors())
app.use(express.json({limit:"20kb"}))
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"))


// custom middlewares
app.use(errorHandler)

// routes
app.use("/api",userRouter)



// db connection
// app.get("/",async(req,res)=>{
//     const result =  await db.query("SELECT current_database()")
//     console.log("result",result)
//     return result
// })
app.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT current_database()");
    // console.log("result", result);
    console.log(`DB connected to ${result.rows[0].current_database}`)
    res.json(result.rows);
  } catch (error) {
    console.error("Database query failed:", error);
    res.status(500).json({ error: error.message });
  }
});
// create table before starting server
createUserTable();

 // listen to server
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})


export default app