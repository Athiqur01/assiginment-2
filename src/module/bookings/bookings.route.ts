import express from "express"
import auth from "../../middleware/auth"
import { Roles } from "../auth/auth.const"
import { bookingController } from "./bookings.controller"

const router= express.Router()
//post/ create booking
router.post("/",auth(), bookingController.createBooking)
//get all bookings
router.get("/", auth(), bookingController.getBookings)
//get all bookings
router.get("/", auth(), bookingController.getBookings)
//update booking
router.put("/:bookingId",auth(), bookingController.updateBooking)



export const bookingRoute= router