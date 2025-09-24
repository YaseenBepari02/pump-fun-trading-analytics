# Demo Video Script

## Introduction (30s)
"Demonstrating a real-time crypto trading analytics system with Docker, Redpanda, Rust, and NextJS."

## Infrastructure (45s)  
```bash
make start
```
Show Redpanda Console at localhost:8080

## Data Ingestion (60s)
```bash
make run-ingestion  
```
Show messages flowing in console

## RSI Calculation (60s)
```bash
make run-rsi
```
Show RSI calculations in logs

## Frontend Demo (75s)
```bash
make run-frontend
```
Navigate to localhost:3000, demo features:
- Token selector
- Price and RSI displays  
- Interactive charts
- Overbought/oversold indicators

## Conclusion (30s)
"Complete real-time pipeline processing live trading data with technical indicators."
