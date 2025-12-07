import { Request, Response } from "express"
import { userServices } from "./user.service"

//get all users
const getAllusers=async(req: Request, res: Response)=>{
    if(req.user?.role != "admin"){
        return res.status(401).json({message: "Unauthorized"})
    }
    const result= await userServices.getAllusers()
    try{
        res.status(200).json({
        success: true,
        message:  "Users retrieved successfully",
        data:result.rows
        })

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}
//update user
const updateUser=async(req: Request, res: Response)=>{
    const role= req.user?.role as string
    const email=req.user?.email
    const bodyEmail=req.body?.email
    console.log("user role:",role )
    if (role !== "admin" && role !== "customer") {
    return res.status(401).json({ message: "Unauthorized" })
        }
    console.log("email check",email == bodyEmail)
    if(role==="customer" && email !== bodyEmail ){
    return res.status(401).json({ message: "Unauthorized" })
    }
    const id= req.params.userId as string
    const loginRole= req.user?.role as string
    const result= await userServices.updateUser(req.body, id , loginRole)
    try{
        res.status(200).json({
        success: true,
        message: "Vehicle updated successfully",
        data:result?.rows[0]
        })

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}

//delete user..................................................
const deleteUser=async(req: Request, res: Response)=>{
    const role= req.user?.role as string
    const email=req.user?.email
    const id= req.params.userId as string
   // const bodyEmail=req.body?.email
    console.log("user role:",role )
    if (role !== "admin") {
     return res.status(401).json({success: false, message: "Unauthorized access"})
        }
    
    try{
        const result= await userServices.deleteUser( id )
        console.log("active order:", result)
        if(result){
        res.status(200).json({
        "success": true,
        "message": "User deleted successfully"
        })
        }
        else{
        res.status(403).json({
        success: false,
        message: "User have active booking",
        })
        }
        

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}

export const userController={
    getAllusers,
    updateUser,
    deleteUser
}