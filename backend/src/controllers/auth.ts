import { Request, Response } from 'express';

export const loginUser = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body;
        res.status(200).json({ message: 'Login successful', username });
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

export const registerUser = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body;
        res.status(201).json({ message: 'User registered successfully', username });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const loginMerchant = async (req: Request, res: Response) => {
    try {
        const { name, password } = req.body;
        res.status(200).json({ message: 'Merchant login successful', name });
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

export const registerMerchant = async (req: Request, res: Response) => {
    try {
        const { name, password } = req.body;
        res.status(201).json({ message: 'Merchant registered successfully', name });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};