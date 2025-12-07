import express from "express"
import { userController } from "./user.controller"
import auth from "../../middleware/auth"
import { Roles } from "../auth/auth.const"

const router= express.Router()
//get all user
router.get("/", auth(Roles.admin), userController.getAllusers)
//update user
router.put("/:userId", auth(), userController.updateUser)
//delete user
router.delete("/:userId", auth(), userController.deleteUser)


export const userRoute= router