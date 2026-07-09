import express from 'express';
import Users from '../models/user.model.js';
import cloudinary from '../config/cloudinary.js';

import globalSearch from '../controllers/global-search.controller.js';

import profileUpload from '../config/profileUpload.js';
import readOnlyGuard from '../middleware/readOnlyGuard.js';
import fetchAdmin from '../middleware/fetchAdmin.js'; 


import { getAdminProfile, sendAdminOtp, updateAdminProfile, verifyAdminOTP } from '../controllers/admin-auth.controller.js';

 
 

const router = express.Router(); 


// GET CURRENT ADMIN PROFILE
router.get('/me', fetchAdmin, getAdminProfile);


// UPDATE ADMIN PROFILE
router.put('/update', fetchAdmin, readOnlyGuard, profileUpload.single("avatar"), updateAdminProfile);



router.post('/send-otp', sendAdminOtp);


router.post('/verify-otp', verifyAdminOTP); 


router.get('/global-search', fetchAdmin, globalSearch);


export default router; 