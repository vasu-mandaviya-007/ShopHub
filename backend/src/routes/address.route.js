import express from 'express';
import fetchUser from '../middleware/fetchUser.js';
import { getAddresses, addAddress, updateAddress, deleteAddress } from '../controllers/address.controller.js';



const router = express.Router();

// Saare routes par 'fetchUser' middleware lagana zaroori hai taaki 'req.user.id' mil sake
router.get('/get', fetchUser, getAddresses); 
router.post('/add', fetchUser, addAddress); 
router.put('/update/:id', fetchUser, updateAddress); 
router.delete('/delete/:id', fetchUser, deleteAddress);


export default router;