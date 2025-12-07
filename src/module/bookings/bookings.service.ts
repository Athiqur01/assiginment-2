import { pool } from "../../config/db"

//create booking
const createBooking=async(payload: Record<string, unknown>)=>{
   
    const {customer_id, vehicle_id, rent_start_date, rent_end_date}=payload

    const dayCount = (new Date(rent_end_date as string).getTime() - new Date(rent_start_date as string).getTime()) / (1000 * 60 * 60 * 24);
     
    const result= await pool.query(`
        SELECT id, vehicle_name, daily_rent_price, availability_status FROM vehicles WHERE id=$1 
        `,[vehicle_id])
        console.log("id", vehicle_id)
        console.log("day", dayCount)

    const rate=result.rows[0].daily_rent_price
    const availability_status=result.rows[0].availability_status
    const vehicalIdDb=result.rows[0].id
    const {vehicle_name, daily_rent_price }=result.rows[0]
     

    // Check availability
    console.log("availability_status", result.rows)
    console.log("check:", vehicalIdDb===vehicle_id)
    console.log("check2:", vehicalIdDb,vehicle_id)
    if (vehicalIdDb && availability_status === 'available') {
     const total_price=rate*dayCount
    const status="active"
    console.log("price", total_price)
    //Insert operation
    const result2= await pool.query(`
        INSERT INTO bookings (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status ) VALUES($1, $2, $3, $4, $5, $6) RETURNING *
        `, [customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status ])
        console.log("vehical--id:", vehicle_id)
        const updateVehicle= await pool.query(`
            UPDATE vehicles SET availability_status= 'booked' WHERE id=$1
            `, [vehicalIdDb])  
        
        return {
        ...result2.rows[0],
        vehicle: {vehicle_name, daily_rent_price}
    }
    }
    
    
    
    
    await pool.query("COMMIT")
     return false       

}
//get bookings
const getBookings=async(id: string, role: string)=>{

    //For customer.....................................
    if(role==="customer"){
        const result= await pool.query(`
            SELECT * FROM bookings WHERE customer_id=$1
            `, [id])
        //console.log("bookings",result.rows)
        const result2=result.rows
        
        const result3= await Promise.all(result2.map(async(booking)=>{
            const vehicle_id=booking?.vehicle_id
            const vehicle= await pool.query(`
                SELECT vehicle_name, registration_number FROM vehicles WHERE id=$1
                `,[vehicle_id])
        //console.log(booking)
        const bookingVehicle=vehicle.rows[0]
        //console.log(vehicle.rows[0])
        return{...booking, vehicle: bookingVehicle}
        }))
        console.log(result3)
        return result3
    }

    // for admin....................................
    if(role==="admin"){
        const result= await pool.query(`
            SELECT * FROM bookings 
            `)
        //console.log("bookings",result.rows)
        const result2=result.rows
        
        const result3= await Promise.all(result2.map(async(booking)=>{
            const vehicle_id=booking?.vehicle_id
            const customer_id=booking?.customer_id
            //customer
            const customer= await pool.query(`
                SELECT name, email FROM users WHERE id=$1
                `,[customer_id])

            //vehicle
            const vehicle= await pool.query(`
                SELECT vehicle_name, registration_number FROM vehicles WHERE id=$1
                `,[vehicle_id])
        //console.log(booking)
        const bookingCustomer=customer.rows[0]
        const bookingVehicle=vehicle.rows[0]
        //console.log(vehicle.rows[0])
        return{...booking,customer: bookingCustomer, vehicle: bookingVehicle}
        }))
        console.log(result3)
        return result3
    }
}

//update booking for customer
const updateBookingForCustomer=async(userId: string, bookingId: string, role: string)=>{
        const bookingInfo= await pool.query(`
            SELECT customer_id, vehicle_id, rent_start_date FROM bookings WHERE id=$1
            `, [bookingId])
        console.log("booking info:",bookingInfo.rows[0].rent_start_date)

        const bookingInfoObj=bookingInfo.rows[0]
        const vehicle_id=bookingInfoObj.vehicle_id
        const customerId=bookingInfoObj.customer_id
        console.log("vehical_id",bookingInfoObj.vehicle_id)
        const startingTime = bookingInfoObj.rent_start_date.getTime()
        console.log(startingTime);
        const currentTime= new Date().getTime()
        const timeDiff=(startingTime-currentTime)
        console.log(timeDiff)
        if (timeDiff>0 && userId===customerId){
            const result= await pool.query(`
                          UPDATE bookings 
                          SET status = 'cancelled' 
                          WHERE id = $1 RETURNING *
                `, [bookingId])
            const result2= await pool.query(`
                          UPDATE vehicles 
                          SET availability_status = 'available'
                          WHERE id = $1 RETURNING *
                `, [vehicle_id])
                console.log()
                return result.rows[0]
                
        }

        else{
            return null
        }

}

//update booking for admin
const updateBookingForAdmin=async(userId: string, bookingId: string, role: string)=>{
        const bookingInfo= await pool.query(`
            SELECT vehicle_id, rent_start_date FROM bookings WHERE id=$1
            `, [bookingId])
        console.log("booking info:",bookingInfo.rows[0].rent_start_date)

        const bookingInfoObj=bookingInfo.rows[0]
        const vehicle_id=bookingInfoObj.vehicle_id
        console.log("vehical_id",bookingInfoObj.vehicle_id)
        const result= await pool.query(`
                          UPDATE bookings 
                          SET status = 'returned' 
                          WHERE id = $1 RETURNING *
                `, [bookingId])
            const result2= await pool.query(`
                          UPDATE vehicles 
                          SET availability_status = 'available'
                          WHERE id = $1 RETURNING availability_status
                `, [vehicle_id])
                console.log(result2)
                return {...result.rows[0], vehicle: result2.rows[0]}
        
        
        

}

export const bookingServices={
    createBooking,
    getBookings,
    updateBookingForCustomer,
    updateBookingForAdmin
}