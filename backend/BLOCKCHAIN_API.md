# Crypto Hut - Blockchain API Documentation

## Overview
Complete REST API for BSC (BEP20) and Polygon PoS blockchain integration with Tatum.io

**Base URL**: `http://localhost:5000/api`

## Network Support
- **BSC (Binance Smart Chain)**: Production mainnet
- **Polygon PoS**: Production mainnet

## ✅ Authentication
All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## 🪙 Wallet APIs (Blockchain)

### Create Wallet
```
POST /wallet/blockchain/create
```
**Body**:
```json
{
  "tokenType": "INRT",
  "network": "BSC"
}
```
**Response**:
```json
{
  "success": true,
  "wallet": {
    "userId": "user_123",
    "tokenType": "INRT",
    "network": "BSC",
    "address": "0x...",
    "privateKey": "encrypted_key",
    "mnemonic": "word word..."
  }
}
```

### Get Wallet Balance
```
GET /wallet/blockchain/balance/:address?network=BSC&tokenContract=0x...
```
**Response**:
```json
{
  "address": "0x...",
  "balance": "1000.50",
  "nativeBalance": "2.5",
  "network": "BSC"
}
```

### Get Wallet Info
```
GET /wallet/blockchain/info/:address?network=BSC
```
**Response**:
```json
{
  "address": "0x...",
  "network": "BSC",
  "balance": "1000",
  "transactionCount": 15,
  "networkConfig": {
    "name": "Binance Smart Chain",
    "chainId": 56,
    "explorer": "https://bscscan.com"
  }
}
```

### Transfer INRT
```
POST /wallet/blockchain/transfer-inrt
```
**Body**:
```json
{
  "toAddress": "0x...",
  "amount": "100",
  "encryptedPrivateKey": "...",
  "network": "BSC"
}
```
**Response**:
```json
{
  "success": true,
  "transaction": {
    "transactionHash": "0x...",
    "from": "0x...",
    "to": "0x...",
    "amount": "100",
    "token": "INRT",
    "network": "BSC"
  }
}
```

### Transfer USDT
```
POST /wallet/blockchain/transfer-usdt
```
**Body**:
```json
{
  "toAddress": "0x...",
  "amount": "100",
  "encryptedPrivateKey": "...",
  "network": "BSC"
}
```
**Response**:
```json
{
  "success": true,
  "transaction": {
    "transactionHash": "0x...",
    "amount": "100",
    "platformFee": "0.1",
    "totalAmount": "100.1",
    "token": "USDT"
  }
}
```

### Withdraw USDT
```
POST /wallet/blockchain/withdraw-usdt
```
**Body**:
```json
{
  "toExternalAddress": "0x...",
  "amount": "100",
  "encryptedPrivateKey": "...",
  "network": "BSC"
}
```
**Response**:
```json
{
  "success": true,
  "withdrawal": {
    "transactionHash": "0x...",
    "amount": "100",
    "withdrawalFee": "1",
    "totalDebit": "101",
    "type": "withdrawal"
  }
}
```

### Get Transaction History
```
GET /wallet/blockchain/transactions/:address?network=BSC
```
**Response**:
```json
{
  "address": "0x...",
  "network": "BSC",
  "transactionCount": 5,
  "transactions": [
    {
      "hash": "0x...",
      "from": "0x...",
      "to": "0x...",
      "value": "100",
      "status": "confirmed",
      "blockNumber": 12345678
    }
  ]
}
```

### Get Transaction Status
```
GET /wallet/blockchain/transaction-status/:txHash?network=BSC
```
**Response**:
```json
{
  "transactionHash": "0x...",
  "status": "confirmed",
  "from": "0x...",
  "to": "0x...",
  "value": "100",
  "gasUsed": "21000"
}
```

### Estimate Gas
```
GET /wallet/blockchain/estimate-gas?fromAddress=0x...&toAddress=0x...&amount=100&network=BSC
```
**Response**:
```json
{
  "estimatedGas": "21000",
  "network": "BSC",
  "gasPrice": "5",
  "estimatedCost": "0.000105"
}
```

---

## 🔒 Escrow APIs (Blockchain)

### Initiate Escrow
```
POST /escrow/blockchain/initiate
```
Locks INRT in escrow for 20 minutes. User sends INRT to merchant.

**Body**:
```json
{
  "merchantId": "merchant_123",
  "merchantAddress": "0x...",
  "amount": "100",
  "encryptedPrivateKey": "...",
  "network": "BSC",
  "inrtContractAddress": "0x..."
}
```
**Response**:
```json
{
  "success": true,
  "escrow": {
    "escrowId": "escrow_1234567890",
    "buyerId": "user_123",
    "merchantId": "merchant_123",
    "escrowAddress": "0x...",
    "amount": "100",
    "status": "locked",
    "transactionHash": "0x...",
    "expiresAt": "2025-12-04T12:25:30Z",
    "timeRemaining": "20 minutes"
  }
}
```

### Upload Proof
```
POST /escrow/blockchain/upload-proof
```
User uploads payment proof for merchant verification.

**Body**:
```json
{
  "escrowId": "escrow_1234567890",
  "proofHash": "sha256...",
  "proofUrl": "https://...",
  "proofDescription": "Payment sent via UPI"
}
```
**Response**:
```json
{
  "success": true,
  "proof": {
    "escrowId": "escrow_1234567890",
    "proofHash": "sha256...",
    "uploadedAt": "2025-12-04T12:20:30Z",
    "status": "pending_merchant_confirmation"
  }
}
```

### Confirm & Release
```
POST /escrow/blockchain/confirm
```
Merchant confirms transaction and funds are released.

**Body**:
```json
{
  "escrowAddress": "0x...",
  "escrowPrivateKey": "encrypted...",
  "merchantAddress": "0x...",
  "amount": "100",
  "network": "BSC",
  "inrtContractAddress": "0x..."
}
```
**Response**:
```json
{
  "success": true,
  "release": {
    "escrowAddress": "0x...",
    "merchantAddress": "0x...",
    "amount": "100",
    "status": "released",
    "transactionHash": "0x...",
    "releasedAt": "2025-12-04T12:22:00Z"
  }
}
```

### Refund Escrow
```
POST /escrow/blockchain/refund
```
Refund INRT back to buyer if merchant doesn't confirm or timeout.

**Body**:
```json
{
  "escrowAddress": "0x...",
  "escrowPrivateKey": "encrypted...",
  "amount": "100",
  "network": "BSC",
  "inrtContractAddress": "0x..."
}
```
**Response**:
```json
{
  "success": true,
  "refund": {
    "escrowAddress": "0x...",
    "buyerAddress": "0x...",
    "amount": "100",
    "status": "refunded",
    "transactionHash": "0x...",
    "refundedAt": "2025-12-04T12:22:30Z"
  }
}
```

### Get Escrow Status
```
GET /escrow/blockchain/status/:escrowAddress?network=BSC&inrtContractAddress=0x...
```
**Response**:
```json
{
  "escrowAddress": "0x...",
  "network": "BSC",
  "lockedBalance": "100",
  "status": "locked",
  "lastUpdated": "2025-12-04T12:20:00Z"
}
```

---

## 💧 Liquidity APIs (Blockchain)

### Create Liquidity Offer
```
POST /liquidity/blockchain/create-offer
```
Merchant creates INRT liquidity offer (1 INRT = 1 INR).

**Body**:
```json
{
  "inrtAmount": "1000",
  "minAmount": "100",
  "maxAmount": "10000",
  "paymentMethod": "bank_transfer",
  "network": "BSC"
}
```
**Response**:
```json
{
  "success": true,
  "offer": {
    "offerId": "offer_1234567890",
    "merchantId": "merchant_123",
    "inrtAmount": "1000",
    "inrRate": 1,
    "minAmount": "100",
    "maxAmount": "10000",
    "network": "BSC",
    "status": "active"
  }
}
```

### Get All Offers
```
GET /liquidity/blockchain/offers?network=BSC&minAmount=100&maxAmount=5000
```
**Response**:
```json
{
  "success": true,
  "count": 50,
  "offers": [
    {
      "offerId": "offer_1",
      "merchantId": "merchant_1",
      "inrtAmount": "1000",
      "minAmount": "100",
      "maxAmount": "10000",
      "inrRate": 1,
      "merchantRating": 4.8
    }
  ]
}
```

### Get Offer Details
```
GET /liquidity/blockchain/offers/:offerId
```

### Buy Liquidity (INRT)
```
POST /liquidity/blockchain/buy
```
User buys INRT from liquidity offer via payment.

**Body**:
```json
{
  "offerId": "offer_1",
  "merchantId": "merchant_1",
  "merchantAddress": "0x...",
  "amount": "100",
  "paymentProof": "txid_or_screenshot",
  "encryptedPrivateKey": "...",
  "network": "BSC"
}
```
**Response**:
```json
{
  "success": true,
  "transaction": {
    "transactionId": "tx_1234567890",
    "type": "liquidity_buy",
    "inrtAmount": "100",
    "inrRate": 1,
    "platformFee": "0.1",
    "transactionHash": "0x...",
    "status": "pending_confirmation"
  }
}
```

### Get Merchant Offers
```
GET /liquidity/blockchain/merchant-offers
```

### Get Liquidity Stats
```
GET /liquidity/blockchain/stats
```
**Response**:
```json
{
  "success": true,
  "stats": {
    "totalOffersActive": 1250,
    "totalINRTLiquidity": "50000",
    "averageRate": 1.0,
    "totalTradesCompleted": 15000,
    "networkDistribution": {
      "BSC": 60,
      "POLYGON": 40
    }
  }
}
```

---

## 🏪 Marketplace APIs (Blockchain)

### Create Listing
```
POST /marketplace/create-listing
```
Merchant creates USDT marketplace listing.

**Body**:
```json
{
  "usdtAmount": "5000",
  "minAmount": "100",
  "maxAmount": "5000",
  "paymentMethod": "bank_transfer",
  "rate": 1.0,
  "network": "BSC"
}
```
**Response**:
```json
{
  "success": true,
  "listing": {
    "listingId": "listing_1234567890",
    "merchantId": "merchant_123",
    "usdtAmount": "5000",
    "minAmount": "100",
    "maxAmount": "5000",
    "rate": 1.0,
    "network": "BSC",
    "status": "active"
  }
}
```

### Get All Listings
```
GET /marketplace/listings?network=BSC&minAmount=100&maxAmount=1000&sortBy=rate
```
**Response**:
```json
{
  "success": true,
  "count": 100,
  "listings": [
    {
      "listingId": "listing_1",
      "merchantId": "merchant_1",
      "usdtAmount": "5000",
      "rate": 1.0,
      "merchantRating": 4.8,
      "responseTime": "1 minute"
    }
  ]
}
```

### Get Listing Details
```
GET /marketplace/listings/:listingId
```

### Buy from Marketplace
```
POST /marketplace/buy
```
User buys USDT from marketplace (sends INRT, 0.1% fee).

**Body**:
```json
{
  "listingId": "listing_1",
  "merchantId": "merchant_1",
  "merchantAddress": "0x...",
  "inrtAmount": "100",
  "rate": 1.0,
  "encryptedPrivateKey": "...",
  "network": "BSC",
  "inrtContractAddress": "0x..."
}
```
**Response**:
```json
{
  "success": true,
  "transaction": {
    "transactionId": "tx_1234567890",
    "type": "marketplace_buy",
    "inrtAmount": "100",
    "usdtAmount": "100",
    "platformFee": "0.1",
    "platformFeePercent": "0.1%",
    "totalInrtDebit": "100.1",
    "transactionHash": "0x...",
    "status": "pending_merchant_confirmation"
  }
}
```

### Sell USDT
```
POST /marketplace/sell-usdt
```
Merchant sends USDT to buyer.

**Body**:
```json
{
  "transactionId": "tx_1234567890",
  "buyerAddress": "0x...",
  "usdtAmount": "100",
  "encryptedPrivateKey": "...",
  "network": "BSC"
}
```
**Response**:
```json
{
  "success": true,
  "transaction": {
    "transactionId": "tx_1234567890",
    "merchantId": "merchant_123",
    "buyerAddress": "0x...",
    "usdtAmount": "100",
    "transactionHash": "0x...",
    "status": "completed"
  }
}
```

### Get Merchant Listings
```
GET /marketplace/merchant-listings
```

### Get Marketplace Stats
```
GET /marketplace/stats
```
**Response**:
```json
{
  "success": true,
  "stats": {
    "totalListingsActive": 2500,
    "totalUSDTLiquidity": "500000",
    "averageRate": 1.0,
    "totalTradesCompleted": 25000,
    "platformFeesCollected": "2500"
  }
}
```

---

## 🏥 Health & Status

### Health Check
```
GET /api/health
```
**Response**:
```json
{
  "status": "OK",
  "message": "Backend server is running",
  "blockchain": "BSC",
  "database": "PostgreSQL",
  "timestamp": "2025-12-04T12:20:00Z"
}
```

### Blockchain Network Status
```
GET /api/blockchain/status
```
**Response**:
```json
{
  "network": "BSC",
  "name": "Binance Smart Chain",
  "chainId": 56,
  "rpcUrl": "https://bsc-dataseed1.binance.org:8545",
  "explorer": "https://bscscan.com",
  "nativeToken": "BNB",
  "status": "active"
}
```

---

## 📊 Fee Structure

| Action | Fee | Token |
|--------|-----|-------|
| USDT Transfer (Marketplace) | 0.1% | USDT |
| INRT Transfer (Liquidity) | 0.1% | INRT |
| USDT Withdrawal | $1 | USDT |
| Marketplace Purchase | 0.1% | INRT |

---

## 🔑 Key Features

✅ **BEP20 & Polygon PoS Support**
- BSC (Binance Smart Chain) integration
- Polygon PoS integration
- Automatic network switching

✅ **Wallet Management**
- Create wallets for INRT & USDT
- Encrypt private keys
- Get balance & transaction history

✅ **Escrow System**
- 20-minute timeout
- Proof upload
- Auto-refund on expiry

✅ **Liquidity Management**
- Create/cancel offers
- 1 INRT = 1 INR rate
- Trading statistics

✅ **Marketplace**
- Buy/sell USDT via INRT
- 0.1% platform fee
- Rating & reputation system

---

## 🚀 Getting Started

1. **Set up Tatum account**: https://tatum.io
2. **Get API key** and add to `.env`
3. **Configure blockchain network** in `.env`
4. **Start backend**: `npm start`
5. **Test endpoints** with Postman or cURL

---

## 📞 Support

- **Tatum Docs**: https://docs.tatum.io/
- **API Reference**: https://apidoc.tatum.io/
- **Community**: https://discord.gg/tatumio
