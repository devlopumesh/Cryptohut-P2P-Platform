# Environment Setup Guide

## 🔧 Prerequisites

- Node.js v14+
- npm or yarn
- PostgreSQL 12+
- Tatum.io account
- Postman (for testing)

---

## 📦 Installation Steps

### 1. Install Dependencies
```bash
cd crypto-platform-backend
npm install
```

### 2. PostgreSQL Setup

#### Windows
```bash
# Using chocolatey
choco install postgresql

# Create database
createdb -U postgres crypto_platform

# Connect to test
psql -U postgres -d crypto_platform
```

#### macOS
```bash
# Using brew
brew install postgresql
brew services start postgresql

# Create database
createdb crypto_platform

# Connect to test
psql crypto_platform
```

#### Linux
```bash
sudo apt-get install postgresql postgresql-contrib

# Create database
sudo -u postgres createdb crypto_platform

# Connect to test
sudo -u postgres psql crypto_platform
```

### 3. Create `.env` File

Copy `.env.example` and customize:
```bash
cp .env.example .env
```

Edit `.env`:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# PostgreSQL Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password_here
DB_NAME=crypto_platform

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRY=24h

# Blockchain Configuration (Choose one: BSC or POLYGON)
BLOCKCHAIN_NETWORK=BSC

# Tatum API Key (Get from https://tatum.io)
TATUM_API_KEY=your_tatum_api_key_here

# Platform Fees
ESCROW_FEE=0.001          # 0.1%
WITHDRAWAL_FEE=1          # $1 USD
LIQUIDITY_FEE=0.001       # 0.1%
MARKETPLACE_FEE=0.001     # 0.1%

# Token Configuration
INRT_RATE=1               # 1 INRT = 1 INR
ESCROW_TIMEOUT_MINUTES=20

# Smart Contract Addresses
INRT_TOKEN_ADDRESS=0x123456789abcdef...
USDT_TOKEN_ADDRESS=0x987654321fedcba...
```

---

## 🌐 Blockchain Network Configuration

### Option 1: BSC (Binance Smart Chain)
```env
BLOCKCHAIN_NETWORK=BSC
```
**Details**:
- Chain ID: 56
- Network: Mainnet
- RPC: https://bsc-dataseed1.binance.org:8545
- Explorer: https://bscscan.com
- Native Token: BNB

### Option 2: Polygon PoS
```env
BLOCKCHAIN_NETWORK=POLYGON
```
**Details**:
- Chain ID: 137
- Network: Mainnet
- RPC: https://polygon-rpc.com
- Explorer: https://polygonscan.com
- Native Token: MATIC

### Testing Networks
For development, use testnet with different API key:
```env
# BSC Testnet
BLOCKCHAIN_NETWORK=BSC
# Use testnet Tatum API key

# Polygon Mumbai Testnet
BLOCKCHAIN_NETWORK=POLYGON
# Use testnet Tatum API key
```

---

## 🔑 Get Tatum API Key

1. **Sign up**: https://tatum.io/
2. **Create account** and verify email
3. **Go to Dashboard**
4. **Create API Key**:
   - Click "API Keys"
   - Create new key
   - Copy API key
5. **Add to `.env`**:
   ```env
   TATUM_API_KEY=your_key_here
   ```

---

## 💾 Smart Contract Setup

### Deploy INRT Token (BEP20)

1. **Go to Remix**: https://remix.ethereum.org/
2. **Create file**: `INRT.sol`
3. **Paste BEP20 contract code**:

```solidity
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract INRT is ERC20, Ownable {
    constructor(uint256 initialSupply) ERC20("INRT", "INRT") {
        _mint(msg.sender, initialSupply * 10 ** decimals());
    }

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }

    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }
}
```

4. **Deploy**:
   - Select network (BSC Mainnet or Mumbai Testnet)
   - Deploy with initial supply (e.g., 1,000,000)
5. **Save contract address** to `.env`

### USDT (Use existing)
- **BSC**: `0x55d398326f99059fF775485246999027B3197955`
- **Polygon**: `0xc2132D05D31c914a87C6611C10748AEb04B58e8F`

---

## 🧪 Quick Test

### 1. Start Backend
```bash
npm start
```

Expected output:
```
✓ Tatum initialized for BSC network
✓ Database connected successfully
✓ Database initialized
✓ Server running on http://localhost:5000
✓ API Base: http://localhost:5000/api
✓ Frontend CORS enabled for development
```

### 2. Health Check
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Backend server is running",
  "blockchain": "BSC",
  "database": "PostgreSQL",
  "timestamp": "2025-12-04T12:20:00Z"
}
```

### 3. Blockchain Status
```bash
curl http://localhost:5000/api/blockchain/status
```

Expected response:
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

## 🚀 Start Development

### Backend
```bash
npm start
```

### Frontend (separate terminal)
```bash
cd ../frontend
npm start
```

---

## 📁 Project Structure

```
crypto-platform-backend/
├── src/
│   ├── config/
│   │   ├── env.ts              # Environment variables
│   │   └── database.ts         # Database connection
│   ├── services/
│   │   ├── tatum.services.ts   # Tatum initialization
│   │   ├── wallet.blockchain.ts
│   │   ├── transaction.blockchain.ts
│   │   └── escrow.blockchain.ts
│   ├── routes/
│   │   ├── wallet.blockchain.ts
│   │   ├── escrow.blockchain.ts
│   │   ├── liquidity.blockchain.ts
│   │   └── marketplace.blockchain.ts
│   ├── middleware/
│   │   ├── auth.ts            # JWT authentication
│   │   └── errorHandler.ts
│   ├── models/                # TypeORM entities
│   └── main.ts               # Entry point
├── .env                       # Environment config
├── .env.example              # Template
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔐 Security Best Practices

### 1. Environment Variables
- ✅ Never commit `.env` file
- ✅ Keep JWT_SECRET unique and long
- ✅ Rotate Tatum API key regularly
- ✅ Use different keys for mainnet/testnet

### 2. Private Keys
- ✅ Always encrypt before storing
- ✅ Never log private keys
- ✅ Use AES-256 encryption
- ✅ Securely manage encryption key

### 3. Database
- ✅ Use strong PostgreSQL password
- ✅ Enable SSL in production
- ✅ Regular backups
- ✅ Monitor connections

### 4. API Security
- ✅ CORS enabled only for frontend URLs
- ✅ Rate limiting (recommended)
- ✅ Input validation on all endpoints
- ✅ Error messages don't leak info

---

## 🆘 Troubleshooting

### PostgreSQL Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution**:
```bash
# Check if PostgreSQL is running
psql -U postgres -d crypto_platform

# If not, start it
# Windows: Net start PostgreSQL
# macOS: brew services start postgresql
# Linux: sudo systemctl start postgresql
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**:
```bash
# Change PORT in .env to 5001
PORT=5001
```

### Tatum API Error
```
Error: Invalid API key
```
**Solution**:
```bash
# Get new API key from https://tatum.io
# Update in .env
TATUM_API_KEY=new_key_here
```

### Database Connection Error
```
Error: password authentication failed
```
**Solution**:
```bash
# Update .env with correct password
DB_PASSWORD=your_correct_password
```

---

## 📊 Monitoring & Logs

### Enable Detailed Logs
```env
NODE_ENV=development  # Shows all logs
```

### Log Files (optional)
Create `logs/` directory for persistent logging:
```bash
mkdir logs
```

---

## 🎯 Next Steps

1. ✅ Complete environment setup (this guide)
2. ✅ Start backend server
3. ✅ Test all APIs (see TESTING_GUIDE.md)
4. ✅ Connect frontend
5. ✅ Deploy to production

---

## 📞 Support Resources

- **Tatum Docs**: https://docs.tatum.io/
- **Node.js Docs**: https://nodejs.org/docs/
- **PostgreSQL Docs**: https://www.postgresql.org/docs/
- **TypeORM Docs**: https://typeorm.io/
- **Express Docs**: https://expressjs.com/

---

## ✅ Verification Checklist

- [ ] Node.js installed (`node -v`)
- [ ] npm installed (`npm -m`)
- [ ] PostgreSQL running
- [ ] `.env` file created
- [ ] Database created (`crypto_platform`)
- [ ] Tatum API key obtained
- [ ] Smart contracts deployed
- [ ] Backend starts without errors
- [ ] Health check responds
- [ ] Blockchain status shows correct network

---

**Backend is ready to go!** 🚀

Start with: `npm start`
