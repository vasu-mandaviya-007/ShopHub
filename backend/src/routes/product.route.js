
import express from 'express';

import upload from '../config/upload.js';
import readOnlyGuard from '../middleware/readOnlyGuard.js';
import fetchAdmin from '../middleware/fetchAdmin.js'; 

import { add_product, allproducts, delete_product, newcollections, popularinwomen, singleproduct, update_product } from '../controllers/product.controller.js';

const router = express.Router();


router.post('/addproduct', fetchAdmin, readOnlyGuard, upload.single('image'), add_product);



router.put('/update/:id', fetchAdmin, readOnlyGuard, upload.single('image'), update_product);



router.delete('/delete/:id', fetchAdmin, readOnlyGuard, delete_product);





// Get all products
// router.get('/allproducts', fetchAdmin, allproducts);
router.get('/allproducts', allproducts);

// Popular in women products
router.get('/popularinwomen', popularinwomen);

// Get Latest Products
router.get('/newcollections', newcollections);

// Get single product details
router.get('/:productId', singleproduct); 



export default router;