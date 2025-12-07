import { Request, Response } from "express"
import { vehicleServices } from "./vehicles.service"

const createVehicle=async(req: Request, res: Response)=>{
    const role= req.user?.role as string
    console.log("user role:",role )
    if(role!="admin"){
        return res.status(401).json({message: "Unauthorized"})
    }
    const result= await vehicleServices.createVehicle(req.body)
    try{
        res.status(201).json({
        success: true,
        message: "Vehicle created successfully",
        data:result.rows[0]
        })

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}
//get all vehicles
const getAllVehicles=async(req: Request, res: Response)=>{
    
    const result= await vehicleServices.getAllVehicles()
    try{
        res.status(200).json({
        success: true,
        message: "Vehicles retrieved successfully",
        data:result.rows
        })

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}
//get single vehicles
const getSingleVehicles=async(req: Request, res: Response)=>{
    const id= req.params.vehicleId as string
    const result= await vehicleServices.getSingleVehicles(id)
    try{
        res.status(200).json({
        success: true,
        message: "Vehicle retrieved successfully",
        data:result.rows
        })

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}

//update vehicles
const updateVehicles=async(req: Request, res: Response)=>{
    const role= req.user?.role as string
    console.log("user role:",role )
    if(role!="admin"){
        return res.status(401).json({message: "Unauthorized"})
    }
    const id= req.params.vehicleId as string
    const result= await vehicleServices.updateVehicles(req.body, id )
    try{
        res.status(200).json({
        success: true,
        message: "Vehicle updated successfully",
        data:result.rows
        })

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}

//delete vehicles..................................................
const deleteVehicles=async(req: Request, res: Response)=>{
    const role= req.user?.role as string
    const id= req.params.vehicleId as string
   // const bodyEmail=req.body?.email
    console.log("user role:",role )
    if (role !== "admin") {
     return res.status(401).json({success: false, message: "Unauthorized access"})
        }
    
    try{
        const result= await vehicleServices.deleteVehicle( id )
        console.log("active order:", result)
        if(result){
        res.status(200).json({
        "success": true,
        "message": "Vehicle deleted successfully"
        })
        }
        else{
        res.status(403).json({
        success: false,
        message: "Vehicle have active booking",
        })
        }
        

    }catch(err: any){
        res.status(500).json({
         success: false,
         message: err.message
        })
    }
}

export const vehiclesController={
    createVehicle,
    getAllVehicles,
    getSingleVehicles,
    updateVehicles,
    deleteVehicles
}