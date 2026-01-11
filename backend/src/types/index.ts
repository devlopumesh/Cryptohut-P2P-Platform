export interface User {
    id: string;
    username: string;
    password: string;
    walletBalances: {
        INRT: number;
        USDT: number;
    };
}

export interface Merchant {
    id: string;
    name: string;
    offers: Offer[];
}

export interface Offer {
    id: string;
    description: string;
    price: number;
}

export interface Wallet {
    userId: string;
    balances: {
        INRT: number;
        USDT: number;
    };
}

export interface Transaction {
    id: string;
    senderId: string;
    receiverId: string;
    amount: number;
    currency: 'INRT' | 'USDT';
    status: 'pending' | 'completed' | 'failed';
    createdAt: Date;
}

export interface Escrow {
    id: string;
    transactionId: string;
    status: 'pending' | 'released' | 'canceled';
}

export interface Token {
    id: string;
    name: string;
    symbol: string;
    totalSupply: number;
}

export interface Fee {
    transactionType: string;
    amount: number;
}

export interface Employee {
    id: string;
    name: string;
    role: string;
    email: string;
}