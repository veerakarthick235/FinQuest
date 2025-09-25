import express from 'express';
import { 
    registerUser, 
    loginUser, 
    getUserStats, 
    updateProgress 
} from '../controllers/userController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/stats', getUserStats);
router.post('/progress', updateProgress); // Route to update points

export default router;