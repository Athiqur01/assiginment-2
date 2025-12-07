import { Request, Response } from "express"
import { bookingServices } from "./bookings.service"

//create booking
const createBooking=async(req: Request, res: Response)=>{
    const role= req.user?.role as string
    console.log("user role:",req )
    
    if (role !== "admin" && role !== "customer") {
    return res.status(401).json({ message: "Unauthorized" })
        }
    
    try{
        const result= await bookingServices.createBooking(req.body)
        if(result){
        res.status(201).json({
        success: true,
        message: "Booking created successfully",
        data:result
        })
        } else{
            res.status(201).json({
        success: false,
        message: "Vehicle have active order",
        })
        }

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}

//get all bookings
const getBookings=async(req: Request, res: Response)=>{
    const role= req.user?.role as string
    const id=req.user?.id as string
    //console.log("user role:",req )

    if (!role) {
    return res.status(401).json({ message: "Unauthorized" })
        }
    if (role !== "admin" && role !== "customer") {
    return res.status(401).json({success: false ,message: "Unauthorized" })
        }
    
    try{
        const result= await bookingServices.getBookings(id, role)
        res.status(200).json({
        success: true,
        message: "Bookings retrieved successfully",
        data:result
        })

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}

//update bookings
const updateBooking=async(req: Request, res: Response)=>{
    const role= req.user?.role as string
    const userId=req.user?.id as string
    const bookingId=req.params.bookingId as string
    //console.log("user role:",req )

    
    if (role !== "admin" && role !== "customer") {
    return res.status(401).json({success: false , message: "Unauthorized" })
        }
    //For customer-------------
    if(role==="customer"){
        try{
        const result= await bookingServices.updateBookingForCustomer(userId, bookingId, role)
        console.log("result",result)
        if(result){
            res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
            data:result
        })
        }
        else{
            res.status(404).json({
            success: false,
            message: "Booking cancellation not possible",
            data:result
        })
        }

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }

    }
  // for admin----------------
   if(role==="admin"){
        try{
        const result= await bookingServices.updateBookingForAdmin(userId, bookingId, role)
        if(result){
            res.status(200).json({
            success: true,
            message: "Booking marked as returned. Vehicle is now available",
            data:result
        })
        }
        else{
            res.status(404).json({
            success: false,
            message: "Booking marked not possible",
            data:result
        })
        }

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }

    }
    
    
}

export const bookingController={
    createBooking,
    getBookings,
    updateBooking
}