import { NextFunction, Request, Response } from "express"
import jwt, { JwtPayload } from 'jsonwebtoken';
import config from "../config";
 const auth=(...roles: string[])=>{
//console.log("roles:",roles)
    return async(req: Request, res: Response, next: NextFunction)=>{
        try{
            const tokenWithBearer= req.headers.authorization
        const splitedToken= tokenWithBearer?.split(" ") as string[]
        const token= splitedToken[1] 
        //console.log()
        if(!token){
            return res.status(401).json({message: "You are not allowed"})
        }
        //decode token
        const decode=jwt.verify(token, config.secret as string) as JwtPayload
        //console.log("verify:", decode)
        req.user=decode
        //decoded user info inserted into req
        if(roles.length && !roles.includes(decode.role as string)){
            console.log("test:",roles.length && !roles.includes(decode.role as string) )
            return res.status(401).json({message: "Unauthorized"})
        }
        console.log("user:",req.user)
        next()
        }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
    }
}

export default auth