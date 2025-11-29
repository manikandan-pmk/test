import express from "express"
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import connectDb from "./config/db.js"
import router from "./routes/userroutes.js"

dotenv.config()

const app = express()
app.use(express.json());

app.use(cors())
const PORT = process.env.PORT || 7500

connectDb()

app.use("/api",router)

app.listen((PORT),()=>{
    console.log(`Server Listening at ${PORT}`)

})