# API Quick Reference

## 🚀 Quick Start

**Base URL**: `http://localhost:5000/api`

**Auth Header**: `Authorization: Bearer <jwt_token>`

---

## 📋 All Endpoints

### 🪙 Wallets (Blockchain)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/wallet/blockchain/create` | Create wallet |
| GET | `/wallet/blockchain/balance/:address` | Get balance |
| GET | `/wallet/blockchain/info/:address` | Get wallet info |
| POST | `/wallet/blockchain/transfer-inrt` | Transfer INRT |
| POST | `/wallet/blockchain/transfer-usdt` | Transfer USDT |
| POST | `/wallet/blockchain/withdraw-usdt` | Withdraw USDT |
| GET | `/wallet/blockchain/transactions/:address` | Get history |
| GET | `/wallet/blockchain/transaction-status/:txHash` | Get TX status |
| GET | `/wallet/blockchain/estimate-gas` | Estimate gas |

### 🔒 Escrow (Blockchain)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/escrow/blockchain/initiate` | Lock funds |
| POST | `/escrow/blockchain/upload-proof` | Upload proof |
| POST | `/escrow/blockchain/confirm` | Release funds |
| POST | `/escrow/blockchain/refund` | Refund buyer |
| GET | `/escrow/blockchain/status/:address` | Get status |
| POST | `/escrow/blockchain/auto-refund` | Process expired |

### 💧 Liquidity (Blockchain)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/liquidity/blockchain/create-offer` | Create offer |
| GET | `/liquidity/blockchain/offers` | Get all offers |
| GET | `/liquidity/blockchain/offers/:id` | Get details |
| POST | `/liquidity/blockchain/buy` | Buy INRT |
| GET | `/liquidity/blockchain/merchant-offers` | My offers |
| GET | `/liquidity/blockchain/stats` | Statistics |

### 🏪 Marketplace (Blockchain)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/marketplace/create-listing` | Create listing |
| GET | `/marketplace/listings` | Get all listings |
| GET | `/marketplace/listings/:id` | Get details |
| POST | `/marketplace/buy` | Buy USDT |
| POST | `/marketplace/sell-usdt` | Send USDT |
| GET | `/marketplace/merchant-listings` | My listings |
| GET | `/marketplace/stats` | Statistics |

### 💪 Health & Status

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/blockchain/status` | Network status |

---

## 🧪 Quick Test Commands

### Test 1: Health Check
```bash
curl http://localhost:5000/api/health
```

### Test 2: Network Status
```bash
curl http://localhost:5000/api/blockchain/status
```

### Test 3: Create Wallet
```bash
curl -X POST http://localhost:5000/api/wallet/blockchain/create \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tokenType":"INRT","network":"BSC"}'
```

### Test 4: Get Balance
```bash
curl "http://localhost:5000/api/wallet/blockchain/balance/0x..." \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📊 Response Format

### Success Response
```json
{
  "success": true,
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message here"
}
```

---

## 🔄 Common Flows

### Flow 1: User Buys INRT (Liquidity)
```
1. Browse offers     → GET /liquidity/blockchain/offers
2. Select offer      → GET /liquidity/blockchain/offers/:id
3. Buy INRT         → POST /liquidity/blockchain/buy
4. Check status     → GET /wallet/blockchain/transaction-status/:txHash
```

### Flow 2: User Buys USDT (Marketplace)
```
1. Browse listings   → GET /marketplace/listings
2. Select listing    → GET /marketplace/listings/:id
3. Buy USDT         → POST /marketplace/buy (0.1% fee)
4. Merchant sends   → POST /marketplace/sell-usdt
5. Check status     → GET /wallet/blockchain/transactions/:address
```

### Flow 3: Secure Escrow
```
1. Initiate escrow   → POST /escrow/blockchain/initiate
2. Upload proof      → POST /escrow/blockchain/upload-proof
3. Check status      → GET /escrow/blockchain/status/:address
4. Confirm & release → POST /escrow/blockchain/confirm
5. Funds transferred ✓
```

### Flow 4: Withdraw Funds
```
1. Check balance     → GET /wallet/blockchain/balance/:address
2. Withdraw USDT     → POST /wallet/blockchain/withdraw-usdt (fee: $1)
3. Check status      → GET /wallet/blockchain/transaction-status/:txHash
```

---

## 💰 Fee Summary

| Operation | Fee |
|-----------|-----|
| Buy USDT (Marketplace) | 0.1% |
| Buy INRT (Liquidity) | 0.1% |
| Withdraw USDT | $1 flat |

---

## 🌐 Network Configuration

### Supported Networks
- **BSC** (Binance Smart Chain) - Mainnet
- **POLYGON** (Polygon PoS) - Mainnet

Switch in `.env`:
```env
BLOCKCHAIN_NETWORK=BSC      # or POLYGON
```

---

## 🔐 Authentication

### Get JWT Token
```
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Use Token
```
Headers:
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

---

## 📝 Request Examples

### POST /wallet/blockchain/create
```json
{
  "tokenType": "INRT",
  "network": "BSC"
}
```

### POST /wallet/blockchain/transfer-inrt
```json
{
  "toAddress": "0x...",
  "amount": "100",
  "encryptedPrivateKey": "...",
  "network": "BSC"
}
```

### POST /liquidity/blockchain/buy
```json
{
  "offerId": "offer_1",
  "merchantId": "merchant_1",
  "merchantAddress": "0x...",
  "amount": "100",
  "paymentProof": "UPI_TXID",
  "encryptedPrivateKey": "...",
  "network": "BSC"
}
```

### POST /marketplace/buy
```json
{
  "listingId": "listing_1",
  "merchantId": "merchant_1",
  "merchantAddress": "0x...",
  "inrtAmount": "100",
  "rate": 1.0,
  "encryptedPrivateKey": "...",
  "network": "BSC"
}
```

### POST /escrow/blockchain/initiate
```json
{
  "merchantId": "merchant_1",
  "merchantAddress": "0x...",
  "amount": "100",
  "encryptedPrivateKey": "...",
  "network": "BSC"
}
```

---

## ⚡ Performance

| Operation | Time |
|-----------|------|
| Create wallet | < 1s |
| Get balance | < 1s |
| Estimate gas | 1-2s |
| Broadcast TX | 1-3s |
| Confirm TX | 1-5 min |
| Escrow timeout | 20 min |

---

## 🚨 Common Errors

| Error | Cause | Fix |
|-------|-------|-----|
| Invalid address | Bad address format | Use `0x` prefix, 40 hex chars |
| Insufficient balance | Not enough funds | Add more tokens |
| Invalid token | JWT expired | Login again |
| Network error | Wrong network | Check `.env` |
| Gas estimation failed | RPC error | Check Tatum API |

---

## 📚 Documentation Links

- **Full API Docs**: `BLOCKCHAIN_API.md`
- **Testing Guide**: `TESTING_GUIDE.md`
- **Setup Guide**: `ENVIRONMENT_SETUP.md`
- **Frontend Guide**: `FRONTEND_CONNECTION_GUIDE.md`

---

## 🎯 Key Numbers

- **Escrow timeout**: 20 minutes
- **INRT rate**: 1 = 1 INR
- **Marketplace fee**: 0.1%
- **Liquidity fee**: 0.1%
- **Withdrawal fee**: $1
- **Max concurrent connections**: 100

---

**Start Backend**: `npm start`

**Test API**: `http://localhost:5000/api/health`

Happy coding! 🚀
