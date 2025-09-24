# Pump.fun Trading Analytics System

A real-time cryptocurrency trading analytics system built with Docker, Redpanda, Rust, and NextJS.

## 🚀 Quick Start

### 1. Start Infrastructure
```bash
make start
```

### 2. Run Data Pipeline (3 terminals)
```bash
# Terminal 1 - Data Ingestion
make run-ingestion

# Terminal 2 - RSI Calculator  
make run-rsi

# Terminal 3 - Frontend
make run-frontend
```

### 3. View Dashboard
- Dashboard: http://localhost:3000
- Redpanda Console: http://localhost:8080

## 📊 Architecture

- **Phase 1**: Docker + Redpanda streaming platform
- **Phase 2**: Python CSV ingestion to Kafka topics
- **Phase 3**: Rust RSI calculation microservice
- **Phase 4**: NextJS dashboard with real-time charts

## 🔧 Technologies

- Docker & Redpanda for streaming
- Rust for high-performance calculations
- NextJS + TypeScript for frontend
- Chart.js for interactive visualization
- TailwindCSS for styling

Built using AI tools for rapid development of unfamiliar technologies.
