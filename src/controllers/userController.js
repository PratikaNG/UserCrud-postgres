import ApiResponse from "../middlewares/apiResponse.js";
import { CreateUser, DeleteUser, GetAllUsers, GetUserByID, UpdateUser } from "../models/userModel.js";

export const createUser = async(req,res,next) =>{
    const {name,email} = req.body;
    try {
        const newUser = await CreateUser(name,email);
        if(newUser) ApiResponse(res,201,"User created successfully!",newUser)
    } catch (error) {
        next(error)
    }
}

export const getAllUsers = async(req,res,next) =>{
    try {
        const allUsers = await GetAllUsers();
        console.log("allUsers",allUsers)
        ApiResponse(res,201,"All users fetched!",allUsers)

    } catch (error) {
        next(error)
    }
}

export const getUserById = async(req,res,next) =>{ 
    const userId = req.params.id
    try {
        const user = await GetUserByID(userId)
        if(!user) return ApiResponse(res,404,"User not found!")
        ApiResponse(res,201,"All users fetched!",user)
    } catch (error) {
        next(error)
    }
}

export const updateUserById = async(req,res,next) =>{
    const userId = req.params.id;
     const {name,email} = req.body; 
    try {
        const user = await UpdateUser(userId,name,email)
        if(!user) return ApiResponse(res,404,"User not found!")
        ApiResponse(res,201,"User data updated!",user) 
    } catch (error) {
        next(error)
    }
}
export const deleteUser = async(req,res,next) =>{
    const id = req.params.id
    try {
        const user = await DeleteUser(id)
        if(!user) return ApiResponse(res,404,"User not found!")
        ApiResponse(res,201,"User deleted!")
    } catch (error) {
        next(error)
    }
}