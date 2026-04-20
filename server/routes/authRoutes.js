import express from 'express';
import { sendInvite, userLogin, userRegister } from '../controllers/user.js';

const router = express.Router();

router.post('/signin', userLogin);
router.post('/signup', userRegister)
router.post('/invite', sendInvite)


export default router;