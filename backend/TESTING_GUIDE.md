# Testing Guide - Blockchain APIs

## 🧪 Quick Testing with cURL

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

### 2. Blockchain Network Status
```bash
curl http://localhost:5000/api/blockchain/status
```

---

## 📝 Testing with Postman

### Setup
1. Import collection from examples below
2. Set `BASE_URL` = `http://localhost:5000/api`
3. Set `TOKEN` = your JWT token from login

### Environment Variables
```
{
  "base_url": "http://localhost:5000/api",
  "token": "your_jwt_token_here",
  "user_address": "0x...",
  "merchant_address": "0x...",
  "network": "BSC"
}
```

---

## 👤 User Workflow Tests

### 1. Create INRT Wallet
```
POST {{base_url}}/wallet/blockchain/create
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "tokenType": "INRT",
  "network": "BSC"
}
```
**Save**: `address`, `privateKey`

### 2. Create USDT Wallet
```
POST {{base_url}}/wallet/blockchain/create
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "tokenType": "USDT",
  "network": "BSC"
}
```

### 3. Check Balance
```
GET {{base_url}}/wallet/blockchain/balance/{{user_address}}?network=BSC
Authorization: Bearer {{token}}
```

### 4. Browse Liquidity Offers
```
GET {{base_url}}/liquidity/blockchain/offers?network=BSC&minAmount=100&maxAmount=1000
Authorization: Bearer {{token}}
```

### 5. Buy INRT from Liquidity
```
POST {{base_url}}/liquidity/blockchain/buy
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "offerId": "offer_1",
  "merchantId": "merchant_1",
  "merchantAddress": "0x...",
  "amount": "100",
  "paymentProof": "UPI_TXN_123456",
  "encryptedPrivateKey": "encrypted_key_here",
  "network": "BSC"
}
```

### 6. Browse Marketplace Listings
```
GET {{base_url}}/marketplace/listings?network=BSC&sortBy=rating
Authorization: Bearer {{token}}
```

### 7. Buy USDT from Marketplace
```
POST {{base_url}}/marketplace/buy
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "listingId": "listing_1",
  "merchantId": "merchant_1",
  "merchantAddress": "0x...",
  "inrtAmount": "100",
  "rate": 1.0,
  "encryptedPrivateKey": "encrypted_key_here",
  "network": "BSC"
}
```

### 8. Transfer INRT to Friend
```
POST {{base_url}}/wallet/blockchain/transfer-inrt
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "toAddress": "0x...",
  "amount": "50",
  "encryptedPrivateKey": "encrypted_key_here",
  "network": "BSC"
}
```

### 9. Withdraw USDT
```
POST {{base_url}}/wallet/blockchain/withdraw-usdt
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "toExternalAddress": "0x...",
  "amount": "100",
  "encryptedPrivateKey": "encrypted_key_here",
  "network": "BSC"
}
```
**Fee**: $1 deducted

### 10. View Transaction History
```
GET {{base_url}}/wallet/blockchain/transactions/{{user_address}}?network=BSC
Authorization: Bearer {{token}}
```

---

## 🏪 Merchant Workflow Tests

### 1. Create INRT Wallet
```
POST {{base_url}}/wallet/blockchain/create
Authorization: Bearer {{merchant_token}}
Content-Type: application/json

{
  "tokenType": "INRT",
  "network": "BSC"
}
```

### 2. Create Liquidity Offer
```
POST {{base_url}}/liquidity/blockchain/create-offer
Authorization: Bearer {{merchant_token}}
Content-Type: application/json

{
  "inrtAmount": "5000",
  "minAmount": "100",
  "maxAmount": "5000",
  "paymentMethod": "bank_transfer",
  "network": "BSC"
}
```

### 3. View My Offers
```
GET {{base_url}}/liquidity/blockchain/merchant-offers
Authorization: Bearer {{merchant_token}}
```

### 4. Create Marketplace Listing
```
POST {{base_url}}/marketplace/create-listing
Authorization: Bearer {{merchant_token}}
Content-Type: application/json

{
  "usdtAmount": "10000",
  "minAmount": "500",
  "maxAmount": "10000",
  "paymentMethod": "upi",
  "rate": 1.0,
  "network": "BSC"
}
```

### 5. View My Listings
```
GET {{base_url}}/marketplace/merchant-listings
Authorization: Bearer {{merchant_token}}
```

### 6. Send USDT to Buyer
```
POST {{base_url}}/marketplace/sell-usdt
Authorization: Bearer {{merchant_token}}
Content-Type: application/json

{
  "transactionId": "tx_1234567890",
  "buyerAddress": "0x...",
  "usdtAmount": "100",
  "encryptedPrivateKey": "encrypted_key_here",
  "network": "BSC"
}
```

---

## 🔒 Escrow Workflow Tests

### 1. Initiate Escrow (User)
```
POST {{base_url}}/escrow/blockchain/initiate
Authorization: Bearer {{user_token}}
Content-Type: application/json

{
  "merchantId": "merchant_1",
  "merchantAddress": "0x...",
  "amount": "100",
  "encryptedPrivateKey": "encrypted_key_here",
  "network": "BSC",
  "inrtContractAddress": "0x..."
}
```
**Save**: `escrowId`, `escrowAddress`, `expiresAt`

### 2. Upload Payment Proof (User)
```
POST {{base_url}}/escrow/blockchain/upload-proof
Authorization: Bearer {{user_token}}
Content-Type: application/json

{
  "escrowId": "escrow_1234567890",
  "proofHash": "sha256abc123",
  "proofUrl": "https://example.com/proof.jpg",
  "proofDescription": "Payment sent via UPI at 12:30 PM"
}
```

### 3. Check Escrow Status (User)
```
GET {{base_url}}/escrow/blockchain/status/{{escrowAddress}}?network=BSC
Authorization: Bearer {{user_token}}
```

### 4. Confirm & Release (Merchant)
```
POST {{base_url}}/escrow/blockchain/confirm
Authorization: Bearer {{merchant_token}}
Content-Type: application/json

{
  "escrowAddress": "0x...",
  "escrowPrivateKey": "encrypted_key_here",
  "merchantAddress": "0x...",
  "amount": "100",
  "network": "BSC",
  "inrtContractAddress": "0x..."
}
```

### 5. Refund (User - if timeout or merchant doesn't confirm)
```
POST {{base_url}}/escrow/blockchain/refund
Authorization: Bearer {{user_token}}
Content-Type: application/json

{
  "escrowAddress": "0x...",
  "escrowPrivateKey": "encrypted_key_here",
  "amount": "100",
  "network": "BSC",
  "inrtContractAddress": "0x..."
}
```

---

## 📊 Statistics & Monitoring

### Liquidity Statistics
```
GET {{base_url}}/liquidity/blockchain/stats
Authorization: Bearer {{token}}
```

### Marketplace Statistics
```
GET {{base_url}}/marketplace/stats
Authorization: Bearer {{token}}
```

---

## ⚠️ Common Test Cases

### Test Case 1: Complete Liquidity Purchase
1. Create user wallet (INRT)
2. Create merchant liquidity offer (5000 INRT)
3. User browses offers
4. User selects offer
5. User uploads payment proof
6. Merchant confirms
7. Verify INRT received

### Test Case 2: Complete Marketplace Purchase
1. Create user wallet (USDT)
2. Create merchant marketplace listing (USDT)
3. User browses listings
4. User initiates purchase (send INRT)
5. Platform deducts 0.1% fee
6. Merchant sends USDT
7. Verify transaction complete

### Test Case 3: Escrow Flow
1. User initiates escrow (100 INRT)
2. INRT locked in escrow
3. User sends payment
4. User uploads proof
5. Merchant verifies proof
6. Merchant confirms
7. Escrow releases INRT
8. Verify merchant received INRT

### Test Case 4: Withdrawal Flow
1. User has 100 USDT
2. User requests withdrawal
3. $1 fee calculated
4. Total debit: $101
5. USDT sent to external wallet
6. Verify $1 fee charged to platform

---

## 🐛 Debugging Tips

### Enable Request Logging
Edit `.env`:
```env
NODE_ENV=development
```

### Check Transaction on Explorer
- **BSC**: https://bscscan.com/tx/0x...
- **Polygon**: https://polygonscan.com/tx/0x...

### Validate Private Key
Check if encrypted correctly:
```javascript
const key = BlockchainWalletService.decryptPrivateKey(encryptedKey);
console.log(key.startsWith('0x')); // Should be true
```

### Check Gas Prices
```bash
curl "{{base_url}}/wallet/blockchain/estimate-gas?fromAddress=0x...&toAddress=0x...&amount=100&network=BSC"
```

---

## ✅ Checklist for Full Testing

- [ ] Create wallet (INRT)
- [ ] Create wallet (USDT)
- [ ] Get balance
- [ ] Transfer INRT
- [ ] Transfer USDT
- [ ] Withdraw USDT ($1 fee)
- [ ] Browse liquidity offers
- [ ] Create liquidity offer (merchant)
- [ ] Buy INRT
- [ ] Browse marketplace
- [ ] Create marketplace listing (merchant)
- [ ] Buy USDT (0.1% fee)
- [ ] Initiate escrow
- [ ] Upload proof
- [ ] Confirm & release (merchant)
- [ ] View transaction history
- [ ] Check statistics

---

## 📞 Troubleshooting

**Q: "Invalid address" error**
A: Ensure address starts with `0x` and has 40 hex characters

**Q: "Insufficient balance" error**
A: Check wallet has enough INRT/USDT + fees

**Q: "Private key decryption failed" error**
A: Ensure correct encrypted key and JWT_SECRET

**Q: Transaction stuck**
A: Wait for blockchain confirmation (1-5 min on BSC/Polygon)

**Q: Escrow expired**
A: Auto-refund triggers after 20 minutes

---

## 🚀 Performance Expectations

- Gas estimation: < 1 second
- Transaction broadcast: 1-3 seconds
- Blockchain confirmation: 1-5 minutes (BSC/Polygon)
- Balance update: 1-10 minutes

---

Happy Testing! 🎉
