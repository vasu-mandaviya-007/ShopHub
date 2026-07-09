// // routes/promoRoutes.js
// import express from 'express';
// import { activatePromoCode, createPromoCode, deactivatePromoCode, listPromoCodes, updatePromoCode, validatePromoCode } from '../controllers/promo.controller.js';
// import fetchAdmin from '../middleware/fetchAdmin.js';
// import readOnlyGuard from '../middleware/readOnlyGuard.js';
// import fetchUser from '../middleware/fetchUser.js';

// const router = express.Router(); 

// router.post('/validate', fetchUser, validatePromoCode); 

// // router.post('/apply', fetchUser, applyPromo); 



// router.post('/admin/promo', fetchAdmin, readOnlyGuard, createPromoCode);

// router.post('/admin/updatePromo', fetchAdmin, readOnlyGuard, updatePromoCode);

// router.get('/admin/promo', fetchAdmin, listPromoCodes);  

// router.patch('/admin/promo/:id/deactivate', fetchAdmin, readOnlyGuard, deactivatePromoCode);

// router.patch('/admin/promo/:id/activate', fetchAdmin, readOnlyGuard, activatePromoCode);

// export default router; 






import express from 'express';


import {
    createPromoCode,
    updatePromoCode,
    listPromoCodes,
    activatePromoCode,
    deactivatePromoCode,
    deletePromoCode,
    validatePromoCode
} from '../controllers/promo.controller.js';

import fetchUser from '../middleware/fetchUser.js';
import fetchAdmin from '../middleware/fetchAdmin.js';
import readOnlyGuard from '../middleware/readOnlyGuard.js';

const router = express.Router();



router.post('/validate', fetchUser, validatePromoCode);

router.post('/admin/promo', fetchAdmin, readOnlyGuard, createPromoCode);

// 🔥 FIX: was `POST /admin/updatePromo` with no :id in the path at all,
// while the controller read `req.params.id` — that param was always
// undefined, so every update request 500'd. Now RESTful and matches the
// activate/deactivate pattern already used below.
router.put('/admin/promo/:id', fetchAdmin, readOnlyGuard, updatePromoCode);

router.get('/admin/promo', fetchAdmin, listPromoCodes);

router.patch('/admin/promo/:id/deactivate', fetchAdmin, readOnlyGuard, deactivatePromoCode);

router.patch('/admin/promo/:id/activate', fetchAdmin, readOnlyGuard, activatePromoCode);

// 🔥 NEW: this route didn't exist before — hard delete had no endpoint.
router.delete('/admin/promo/:id', fetchAdmin, readOnlyGuard, deletePromoCode);

export default router;