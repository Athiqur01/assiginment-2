import { Request, Response } from "express"
import { authServices } from "./auth.service"

//signup
const userSignup=async(req: Request, res: Response)=>{
    
    const result= await authServices.userSignup(req.body)
    try{
        res.status(201).json({
        success: true,
        message: "User registered successfully",
        data:result.rows[0] 
        })

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}

//signin
const userSignin=async(req: Request, res: Response)=>{
    
    
    try{
        const result= await authServices.userSignin(req.body)
        res.status(200).json({
        success: true,
        message: "Login successful",
        data:result 
        })

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}

export const authController={
    userSignup,
    userSignin
}