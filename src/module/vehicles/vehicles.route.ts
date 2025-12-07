import express from "express"
import { vehiclesController } from "./vehicles.controller"
import auth from "../../middleware/auth"
import { Roles } from "../auth/auth.const"

const router=express.Router()
//post route
router.post("/", auth(Roles.admin), vehiclesController.createVehicle)
// get all vehicles
router.get("/",vehiclesController.getAllVehicles )
// get all vehicles
router.get("/:vehicleId",vehiclesController.getSingleVehicles )
// update vehicles
router.put("/:vehicleId",auth(Roles.admin) ,vehiclesController.updateVehicles )
//delete vehicles
router.delete("/:vehicleId", auth(), vehiclesController.deleteVehicles)


export const vehiclesRoute= router
