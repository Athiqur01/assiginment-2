import express, { Request, Response } from "express"
import { initDb } from "./config/db"
import { authRoute } from "./module/auth/auth.routs"
import config from "./config"
import { vehiclesRoute } from "./module/vehicles/vehicles.route"
import { userRoute } from "./module/users/user.route"
import { bookingRoute } from "./module/bookings/bookings.route"

const app= express()
const port=config.port

//json parser using middleware
app.use(express.json())

//Database
initDb()

//auth route
app.use("/api/v1/auth", authRoute)
//vehicles route
app.use("/api/v1/vehicles", vehiclesRoute)

//users route
app.use("/api/v1/users", userRoute)
//booking route
app.use("/api/v1/bookings", bookingRoute)

//root route
app.get("/", (req: Request, res: Response)=>{
    res.send("This is root route")
})

app.listen(5000, ()=>{
    console.log(`Server is listening in port ${port}`)
})