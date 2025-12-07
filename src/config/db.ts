import {Pool} from "pg"
import config from "."

//db connection
export const pool= new Pool({
  connectionString: config.connection_str
})

export const initDb=async()=>{
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY, 
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL CHECK (email = LOWER(email)),
        password TEXT NOT NULL CHECK (LENGTH(password) >= 6),
        phone VARCHAR(50) NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('admin', 'customer'))
        )
        `)
    await pool.query(`
        CREATE TABLE IF NOT EXISTS vehicles(
        id SERIAL PRIMARY KEY, 
        vehicle_name VARCHAR(100) NOT NULL,
        type VARCHAR(20) NOT NULL CHECK (type IN ('car', 'bike', 'van', 'SUV')),
        registration_number VARCHAR(100) NOT NULL UNIQUE,
        daily_rent_price DECIMAL(10,2) NOT NULL CHECK (daily_rent_price > 0),
        availability_status VARCHAR(20) NOT NULL CHECK (availability_status IN ('available', 'booked'))
        )
        `)
    await pool.query(`
        CREATE TABLE IF NOT EXISTS bookings(
        id SERIAL PRIMARY KEY, 
        customer_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        vehicle_id INT NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
        rent_start_date DATE NOT NULL,
        rent_end_date   DATE NOT NULL CHECK (rent_end_date > rent_start_date),
        total_price DECIMAL(10,2) NOT NULL CHECK (total_price > 0),
        status VARCHAR(30) NOT NULL CHECK (status IN ('active', 'cancelled', 'returned'))
        )
        `)
    await pool.query(`
        UPDATE bookings
        SET status= 'returned'
        WHERE status= 'active'
        AND rent_end_date < CURRENT_DATE;
        `)
    await pool.query(`
        UPDATE vehicles 
        SET availability_status = 'available'
        WHERE id IN (
        SELECT vehicle_id 
        FROM bookings 
        WHERE status = 'returned'
        AND rent_end_date < CURRENT_DATE)
        `)
}