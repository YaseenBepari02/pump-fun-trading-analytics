# Setup Guide

## Prerequisites
- Docker Desktop
- Python 3.8+
- Rust (auto-installed)
- Node.js 16+

## Quick Setup
1. Extract zip file
2. Run `make start` 
3. Follow demo script for full walkthrough

## Manual Steps
```bash
# 1. Start Redpanda
docker-compose up -d

# 2. Install Python deps
pip install -r requirements.txt

# 3. Run ingestion
python3 data_ingestion.py

# 4. Install Rust (if needed)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# 5. Run RSI calculator
cargo run

# 6. Install Node deps & run frontend  
cd frontend
npm install
npm run dev
```

## Verification
- Redpanda Console: http://localhost:8080
- Frontend Dashboard: http://localhost:3000
- Check topics: trade-data, rsi-data
