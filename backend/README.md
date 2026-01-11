# Cryptocurrency Platform Backend

This project is a backend system for a cryptocurrency platform that includes separate login systems for users and merchants, user dashboards, liquidity management, transaction handling, wallet management, an escrow system, and an admin section for monitoring activities.

## Features

- **User and Merchant Authentication**: Separate login systems for users and merchants with registration and login functionalities.
- **User Dashboard**: Access to user-specific data including liquidity sections for buying INRT tokens and USDT.
- **Transaction Management**: Create, process, and view transaction history with associated fees.
- **Wallet Management**: Manage wallet balances, including INRT and USDT, with withdrawal capabilities.
- **Escrow System**: Secure transactions through an escrow system that manages the creation and confirmation of escrow transactions.
- **Liquidity Management**: Manage liquidity offers and marketplace listings for trading.
- **Admin Section**: Monitor activities and manage employee profiles for administrative purposes.

## Project Structure

```
crypto-platform-backend
├── src
│   ├── main.ts
│   ├── config
│   │   ├── database.ts
│   │   └── env.ts
│   ├── controllers
│   │   ├── auth.ts
│   │   ├── user.ts
│   │   ├── merchant.ts
│   │   ├── wallet.ts
│   │   ├── transaction.ts
│   │   ├── escrow.ts
│   │   ├── liquidity.ts
│   │   ├── trade.ts
│   │   ├── fee.ts
│   │   └── admin.ts
│   ├── routes
│   │   ├── auth.ts
│   │   ├── user.ts
│   │   ├── merchant.ts
│   │   ├── wallet.ts
│   │   ├── transaction.ts
│   │   ├── escrow.ts
│   │   ├── liquidity.ts
│   │   ├── trade.ts
│   │   ├── fee.ts
│   │   └── admin.ts
│   ├── models
│   │   ├── User.ts
│   │   ├── Merchant.ts
│   │   ├── Wallet.ts
│   │   ├── Transaction.ts
│   │   ├── Escrow.ts
│   │   ├── Token.ts
│   │   ├── Fee.ts
│   │   └── Employee.ts
│   ├── services
│   │   ├── auth.ts
│   │   ├── user.ts
│   │   ├── merchant.ts
│   │   ├── wallet.ts
│   │   ├── transaction.ts
│   │   ├── escrow.ts
│   │   ├── liquidity.ts
│   │   ├── trade.ts
│   │   ├── fee.ts
│   │   └── admin.ts
│   ├── middleware
│   │   ├── auth.ts
│   │   ├── errorHandler.ts
│   │   └── validation.ts
│   ├── types
│   │   └── index.ts
│   └── utils
│       ├── logger.ts
│       └── helpers.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd crypto-platform-backend
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage

To start the application, run:
```
npm start
```

Ensure that your environment variables are set up correctly in the `.env` file.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License.