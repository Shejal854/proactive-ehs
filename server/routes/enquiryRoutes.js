import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { createEnquiry, listEnquiries } from '../controllers/enquiryController.js';
import requireAdminKey from '../middleware/requireAdminKey.js';

const router = Router();
const enquiryRateLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 });

router.post('/', enquiryRateLimit, createEnquiry);
router.get('/', requireAdminKey, listEnquiries);

export default router;
