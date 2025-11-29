import express from 'express'
import { userget, userregister } from '../controllers/UserController.js'

const router = express.Router()

router.post("/register",userregister)
router.get("/register",userget)

export default router