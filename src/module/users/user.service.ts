import { pool } from "../../config/db"

//get all vehicles
const getAllusers=async()=>{
    const result= await pool.query(`
        SELECT id, name, email, phone, role FROM users 
        `) 

        return result
}
//update user
const updateUser=async(payload: Record<string, unknown>, id: string, loginRole: string)=>{
    const {name, email, phone, role }=payload
        if(loginRole==="admin"){
            const result= await pool.query(`
                                    UPDATE users SET
                                    name  = COALESCE($1, name),
                                    email = COALESCE($2, email),
                                    phone = COALESCE($3, phone),
                                    role  = COALESCE($4, role)
                                    WHERE id = $5 RETURNING *
        `,[name, email, phone, role, id]) 
        return result
        }
        if(loginRole==="customer"){
            const result= await pool.query(`
                                    UPDATE users SET
                                    name  = COALESCE($1, name),
                                    email = COALESCE($2, email),
                                    phone = COALESCE($3, phone),
                                    role  = 'customer' 
                                    WHERE id = $4 RETURNING *
        `,[name, email, phone, id]) 
        return result
        }
    
}

//Delete user--------------------------
const deleteUser=async(id: string)=>{
    const bookingInfo= await pool.query(`
        SELECT * FROM bookings WHERE customer_id =$1 AND status= 'active'
        `,[id])
    
        const countActiveOrder=bookingInfo.rows.length
        console.log(bookingInfo.rows.length)
        if(countActiveOrder>0){
            return false
        }
        await pool.query(`DELETE FROM users WHERE id=$1`, [id])
        return true
    

}


export const userServices={
    getAllusers,
    updateUser,
    deleteUser
}