import express from 'express';
import fetchAdmin from '../middleware/fetchAdmin.js';
import readOnlyGuard from '../middleware/readOnlyGuard.js';

import { clearCache, deleteAdminAccount, getAppearanceSettings, getExportData, getNotificationSettings, getPublicStoreSettings, getStoreSettings, updateAppearanceSettings, updateNotificationSettings, updateStoreSettings } from '../controllers/admin-settings.controller.js';

const router = express.Router();

// ── GET APPEARANCE SETTINGS ──
router.get('/appearance-settings', fetchAdmin, readOnlyGuard, getAppearanceSettings);

// ── UPDATE APPEARANCE SETTINGS (Protected by Demo Mode) ──
router.put('/appearance-settings', fetchAdmin, readOnlyGuard, updateAppearanceSettings);



// ── GET STORE SETTINGS ──
router.get('/store-settings', fetchAdmin, getStoreSettings);

router.get('/public/store-settings', getPublicStoreSettings);

// ── UPDATE STORE SETTINGS (Protected by Demo Mode) ──
router.put('/store-settings', fetchAdmin, readOnlyGuard, updateStoreSettings);



// ── GET NOTIFICATION SETTINGS ──
router.get('/notification-settings', fetchAdmin, getNotificationSettings);

// ── UPDATE NOTIFICATION SETTINGS (Protected by Demo Mode) ──
router.put('/notification-settings', fetchAdmin, readOnlyGuard, updateNotificationSettings);




// ── 1. EXPORT DATA (GET) ──
router.get('/export-data', fetchAdmin, readOnlyGuard, getExportData);

// ── 2. CLEAR CACHE (POST) ──
router.post('/clear-cache', fetchAdmin, readOnlyGuard, clearCache);

// ── 3. DELETE ACCOUNT (DELETE) ──
router.delete('/delete-account', fetchAdmin, readOnlyGuard, deleteAdminAccount);


export default router;