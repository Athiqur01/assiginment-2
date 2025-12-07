import { pool } from "../../config/db"
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import config from "../../config";

//user signup
const userSignup=async(payload: Record<string, unknown>)=>{
    const {name, email, password, phone, role}=payload
    const hashPassword= await bcrypt.hash(password as string, 10)
    const result= await pool.query(`
        INSERT INTO users (name, email,password, phone, role ) VALUES($1, $2, $3, $4, $5) RETURNING id, name, email, phone, role
        `, [name, email,hashPassword, phone, role])


    return result

}
//user signin
const userSignin= async(payload: Record<string, unknown>)=>{
    const {email, password}=payload
    console.log(email, password)
    const result= await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [email])
        
    const user= result.rows[0]
    const match= bcrypt.compare(password as string, user.password)
    if(!match){
        return false
    }
    const secret=config.secret

    const token=jwt.sign({id:user.id, name:user.name, email: user.email, role: user.role}, secret as string, {expiresIn: "7d"})
    console.log(token)
    return {token, user}

}


export const authServices={
    userSignup,
    userSignin
}