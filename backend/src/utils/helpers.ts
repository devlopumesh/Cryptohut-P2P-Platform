import * as bcrypt from 'bcryptjs';

export const generateUniqueId = (): string => {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

export const hashPassword = async (password: string): Promise<string> => {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
};

export const comparePasswords = async (password: string, hashedPassword: string): Promise<boolean> => {
    return await bcrypt.compare(password, hashedPassword);
};

export const formatAddress = (address: string): string => {
    return address.substring(0, 6) + '...' + address.substring(address.length - 4);
};

export const calculateFee = (amount: number, feePercentage: number): number => {
    return (amount * feePercentage) / 100;
};