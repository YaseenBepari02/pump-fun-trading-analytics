# 🚀 Pump.fun Trading Analytics System
### Real-time Cryptocurrency Trading Analytics with AI-Powered Development

<div align="center">

![Rust Logo](https://github.com/YaseenBepari02/pump-fun-trading-analytics/raw/main/assets/rust-logo.png) &nbsp;&nbsp;&nbsp; ![NextJS Logo](https://github.com/YaseenBepari02/pump-fun-trading-analytics/raw/main/assets/nextjs-logo.png) &nbsp;&nbsp;&nbsp; ![Docker Logo](https://github.com/YaseenBepari02/pump-fun-trading-analytics/raw/main/assets/docker-logo.png)

**Technologies:** Docker • Redpanda • Rust • NextJS • TypeScript

[![GitHub Stars](https://img.shields.io/github/stars/YaseenBepari02/pump-fun-trading-analytics?style=social)](https://github.com/YaseenBepari02/pump-fun-trading-analytics)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![AI Assisted](https://img.shields.io/badge/AI-Assisted%20Development-blue)](https://github.com/YaseenBepari02/pump-fun-trading-analytics)

</div>

---

## 🎯 Overview

This assignment evaluates your ability to **rapidly learn new technologies** and **solve complex problems using AI tools**. We expect you to leverage AI assistants (ChatGPT, Claude, Copilot, etc.) throughout this process, as this reflects real-world development practices.

> **🧠 Primary Focus:** Learning agility and AI-assisted problem-solving skills, not prior knowledge in cryptocurrency or financial markets.

---

## 🏗️ System Architecture

```mermaid
graph LR
    A[CSV Data] --> B[Python Ingestion]
    B --> C[Redpanda Kafka]
    C --> D[Rust RSI Service]
    D --> C
    C --> E[NextJS Dashboard]
    C --> F[Management Console]
    
    style A fill:#ff9999
    style B fill:#99ccff
    style C fill:#99ff99
    style D fill:#ffcc99
    style E fill:#cc99ff
    style F fill:#ffff99
```

<div align="center">

![Dashboard Preview](https://github.com/YaseenBepari02/pump-fun-trading-analytics/raw/main/assets/dashboard-preview.png)
*Professional trading dashboard with real-time RSI indicators*

</div>

---

## 📊 Evaluation Criteria

### 🎯 Completion-Based Scoring (100%)

<div align="center">

| Phase | Component | Weight | Status |
|-------|-----------|--------|--------|
| 🐳 **Phase 1** | Infrastructure Setup | 25% | ✅ Complete |
| 📊 **Phase 2** | Data Ingestion | 25% | ✅ Complete |
| 🦀 **Phase 3** | Rust RSI Processing | 25% | ✅ Complete |
| ⚛️ **Phase 4** | NextJS Dashboard | 25% | ✅ Complete |

</div>

### 🌟 Key Guidelines

- **🚫 No Support Provided:** Use AI tools, documentation, and research
- **🎯 Interpretation Freedom:** Document assumptions and proceed decisively  
- **📈 Progress Over Perfection:** Working components > broken "complete" code
- **🤖 AI Usage Expected:** Extensive AI collaboration is a core measured skill
- **⚡ Technology Requirements:** Must use exact tech stack (no substitutions)

---

## 🌍 Background

You're building a **real-time cryptocurrency trading analytics system** using pump.fun trading data. The system processes live trading data, calculates technical indicators, and displays them in an interactive dashboard.

<div align="center">

![Streaming Architecture](https://github.com/YaseenBepari02/pump-fun-trading-analytics/raw/main/assets/streaming-architecture.png)
*Real-time data streaming and processing architecture*

</div>

> **💡 Note:** Unfamiliarity with blockchain, cryptocurrency, pump.fun, or RSI is expected and intentional!

---

## 📈 Technical Challenge

Working with `trades_data.csv` containing **~2,500 trades** from **5 pump.fun tokens**:

```csv
block_time,transaction_signature,token_address,is_buy,price_in_sol,amount_in_sol,rsi_value...
```

---

## 🚀 Assignment Phases

### 🐳 Phase 1: Infrastructure Setup (Docker + Redpanda)

**🎯 Objective:** Set up Redpanda broker using Docker for real-time data streaming

**📋 Requirements:**
- ✅ Create `docker-compose.yml` for Redpanda instance
- ✅ Configure Redpanda for local development  
- ✅ Create topics: `trade-data` and `rsi-data`
- ✅ Include Redpanda Console management UI

<div align="center">

![Redpanda Architecture](https://github.com/YaseenBepari02/pump-fun-trading-analytics/raw/main/assets/redpanda-architecture.png)
*Redpanda streaming platform with Kafka compatibility*

</div>

---

### 📊 Phase 2: Data Ingestion (Python)

**🎯 Objective:** Load CSV data into Redpanda as message stream

**📋 Requirements:**
- ✅ Python data ingestion script
- ✅ Parse `trades_data.csv` and publish JSON messages
- ✅ Real-time streaming simulation to `trade-data` topic

```python
# Sample ingestion code
producer.send('trade-data', value=trade_data)
logger.info(f"Published trade for {token_address}")
```

---

### 🦀 Phase 3: Backend Development (Rust)

**🎯 Objective:** Build Rust microservice for RSI calculation

**📋 Requirements:**
- ✅ Rust application with `tokio` and `rdkafka`
- ✅ Consume messages from `trade-data` topic
- ✅ Implement 14-period RSI calculation per token
- ✅ Publish RSI values to `rsi-data` topic

<div align="center">

![Rust Performance](https://github.com/YaseenBepari02/pump-fun-trading-analytics/raw/main/assets/rust-performance.png)
*High-performance RSI calculations in Rust*

</div>

```rust
// RSI calculation snippet
fn calculate_rsi(&self) -> f64 {
    let rs = avg_gain / avg_loss;
    100.0 - (100.0 / (1.0 + rs))
}
```

---

### ⚛️ Phase 4: Frontend Development (NextJS)

**🎯 Objective:** Create dashboard displaying price and RSI data

**📋 Requirements:**
- ✅ NextJS application with TypeScript
- ✅ Single-page dashboard with token selector
- ✅ Interactive price and RSI charts (Chart.js)
- ✅ Real-time overbought/oversold indicators
- ✅ Clean, professional interface

<div align="center">

![Dashboard Features](https://github.com/YaseenBepari02/pump-fun-trading-analytics/raw/main/assets/dashboard-features.png)
*Interactive charts with RSI indicators and token selection*

</div>

**🎨 UI Features:**
- 📱 Responsive design with TailwindCSS
- 📊 Real-time Chart.js visualizations  
- 🎯 RSI overbought (>70) / oversold (<30) signals
- 🔄 Live data updates every 2 seconds
- 🎛️ Token selector for all 5 pump.fun tokens

---

## 🤖 AI Tool Usage Guidelines

**We ENCOURAGE and EXPECT extensive AI tool usage:**

<div align="center">

| Usage Area | AI Applications | Tools Used |
|------------|----------------|------------|
| 🔍 **Research** | Redpanda, Rust, blockchain concepts, RSI | ChatGPT, Claude |
| 💻 **Code Generation** | Boilerplate, configs, implementations | GitHub Copilot |
| 🛠️ **Problem Solving** | Debugging, technical challenges | Perplexity, Stack Overflow |
| ✅ **Best Practices** | Code review, optimization, architecture | Multiple AI assistants |

</div>

---

## 🎬 Submission Requirements

### 📋 Submission Method:

1. **🐱 GitHub Repository:** Complete solution with documentation
2. **🎥 Demo Video:** 1-2 minute demonstration of working system
3. **📧 Submit:** GitHub link + video to point of contact

<div align="center">

![Demo Preview](https://github.com/YaseenBepari02/pump-fun-trading-analytics/raw/main/assets/demo-preview.png)
*System demonstration showing RSI data flow and frontend visualization*

</div>

---

## 🛠️ Quick Start

```bash
# 1. Start Infrastructure
make start

# 2. Run Data Pipeline (3 terminals)
make run-ingestion  # Terminal 1
make run-rsi       # Terminal 2  
make run-frontend  # Terminal 3
```

**🌐 Access Points:**
- Dashboard: http://localhost:3000
- Redpanda Console: http://localhost:8080

---

## 🏆 Success Metrics

<div align="center">

**This assignment tests real-world skills:**

✅ Working with unfamiliar technology stacks  
✅ Processing streaming data at scale  
✅ Building full-stack applications  
✅ **Most importantly:** Using AI tools to accelerate development

</div>

---

<div align="center">

**🚀 Good luck! We're excited to see your problem-solving approach and AI collaboration effectiveness!**

[![View Project](https://img.shields.io/badge/View-Project%20Demo-blue?style=for-the-badge)](https://github.com/YaseenBepari02/pump-fun-trading-analytics)
[![Watch Demo](https://img.shields.io/badge/Watch-Demo%20Video-red?style=for-the-badge)](https://github.com/YaseenBepari02/pump-fun-trading-analytics)

---

*💡 This assignment evaluates learning agility and AI-assisted problem-solving in a fast-paced development environment.*

</div>
