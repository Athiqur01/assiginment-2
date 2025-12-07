import express from "express"
import { authController } from "./auth.controller"

const router= express.Router()

//Registration
router.post("/signup", authController.userSignup)

//signin
router.post("/signin", authController.userSignin)

export const authRoute=router