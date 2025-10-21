import db from "../dbConfig/dbconf";

export const CreateUser = async(name,email) =>{
    const result = db.query("INSERT INTO users (name,email) VALUES ($1,$2) RETURNING *",[name,email]);
    return result.rows[0]
}
export const GetAllUsers = async() =>{
    const result = db.query("SELECT * FROM users")
    return result.rows[0]
}
export const GetUserByID = async(id) =>{
    const result = db.query("SELECT * FROM users WHERE id = $1",[id])
    return result.rows[0] 
}
export const UpdateUser = async(id,name,email) =>{
const result = db.query("UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING *",[name,email,id])
    return result.rows[0]
}
export const DeleteUser = async(id) =>{
const result = db.query("DELETE FROM users WHERE id=$1 RETURNING *",[id])
    return result.rows[0]
}
