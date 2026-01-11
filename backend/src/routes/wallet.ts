import { Router } from 'express';
import { 
    getBalance, 
    withdraw, 
    deposit 
} from '../controllers/wallet';

const router: any = Router();

// Route to get wallet balance
router.get('/balance', getBalance);

// Route to withdraw funds
router.post('/withdraw', withdraw);

// Route to deposit funds
router.post('/deposit', deposit);

export default router;