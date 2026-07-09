import express from 'express';
import { getProfile, updateProfile, changePassword, getAllCustomers, deleteCustomer, updateCustomer } from '../controllers/user.controller.js';
import fetchUser from '../middleware/fetchUser.js'; // Centralized middleware import
import fetchAdmin from '../middleware/fetchAdmin.js';
import readOnlyGuard from '../middleware/readOnlyGuard.js'; 


const router = express.Router();
  

router.get('/allusers', fetchAdmin, getAllCustomers);

/* ─────────────────────────────────────────────────
   2. UPDATE CUSTOMER (Admin Only)
   Endpoint: PUT /account/admin/update/:id
───────────────────────────────────────────────── */
router.put('/admin/update/:id', fetchAdmin, readOnlyGuard, updateCustomer); 
 
/* ─────────────────────────────────────────────────
   3. DELETE CUSTOMER (Admin Only)
   Endpoint: DELETE /account/admin/delete/:id
───────────────────────────────────────────────── */
router.delete('/admin/delete/:id', fetchAdmin, readOnlyGuard, deleteCustomer);




// GET  /account/profile
router.get('/profile', fetchUser, getProfile); 

// POST /account/update
router.post('/update', fetchUser, updateProfile);

// POST /account/changepassword
router.post('/changepassword', fetchUser, changePassword);

export default router;