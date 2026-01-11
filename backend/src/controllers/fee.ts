import { Request, Response } from 'express';

// Calculate transaction fee based on the amount
export const calculateFee = async (req: Request, res: Response) => {
    const { amount } = req.body;
    try {
        const fee = (0.1 / 100) * amount;
        res.status(200).json({ fee });
    } catch (error) {
        res.status(500).json({ message: 'Error calculating fee', error });
    }
};

// Get fees
export const getFees = async (req: Request, res: Response) => {
    try {
        res.status(200).json({ fees: { percentage: 0.1, flatFee: 0 } });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving fees', error });
    }
};

// Update fees
export const updateFees = async (req: Request, res: Response) => {
    try {
        const { newFee } = req.body;
        res.status(200).json({ message: 'Fee updated successfully', fee: newFee });
    } catch (error) {
        res.status(500).json({ message: 'Error updating fee', error });
    }
};

// Update transaction fee
export const updateFee = async (req: Request, res: Response) => {
    const { newFee } = req.body;
    try {
        res.status(200).json({ message: 'Fee updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating fee', error });
    }
};

// Get current transaction fee
export const getCurrentFee = async (req: Request, res: Response) => {
    try {
        res.status(200).json({ fee: { percentage: 0.1, flatFee: 0 } });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching current fee', error });
    }
};