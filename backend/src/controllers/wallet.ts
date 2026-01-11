import { Request, Response } from 'express';

export const getBalance = async (req: Request, res: Response) => {
    try {
        res.status(200).json({ balance: 0 });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving balance', error });
    }
};

export const withdraw = async (req: Request, res: Response) => {
    try {
        const { amount } = req.body;
        res.status(200).json({ message: 'Withdrawal successful', amount });
    } catch (error) {
        res.status(500).json({ message: 'Error processing withdrawal', error });
    }
};

export const deposit = async (req: Request, res: Response) => {
    try {
        const { amount } = req.body;
        res.status(200).json({ message: 'Deposit successful', amount });
    } catch (error) {
        res.status(500).json({ message: 'Error processing deposit', error });
    }
};