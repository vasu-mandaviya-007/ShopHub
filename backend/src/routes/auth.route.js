import express from "express"
import { forgetPass, getOtpTimer, login, register, updatePass, verifyOtp } from "../controllers/auth.controller.js";


const router = express.Router();

router.post("/login", login);  

router.post("/register", register); 

router.post("/forgetPass", forgetPass); 

router.post("/verifyOtp", verifyOtp); 

router.post("/getOtpTimer", getOtpTimer);

router.post("/updatePass", updatePass);



export default router;