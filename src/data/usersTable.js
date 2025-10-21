import db from "../dbConfig/dbconf.js"

const createUserTable = async() =>{
    const queryText = `CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
)`;

try {
    db.query(queryText)
    console.log("User table created if not exists")
} catch (error) {
    console.log("Error creating user table: ",error)
}
}

export default createUserTable