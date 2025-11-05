import express from 'express';
import { protect } from '../middleware/auth.js';
import { 
  generateAvatar, 
  getGeneratedAvatars,
  downloadAvatar 
} from '../controllers/avatarController.js';

const router = express.Router();

// Protected routes
router.route('/generate').post(protect, generateAvatar);
router.route('/my-avatars').get(protect, getGeneratedAvatars);
router.route('/download/:id').get(protect, downloadAvatar);

export default router;