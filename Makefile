# Pump.fun Trading Analytics System
# Full-stack application with Docker, Redpanda, Rust, and NextJS

.PHONY: help setup start stop logs clean install-deps run-ingestion run-rsi run-frontend

help: ## Show this help message
	@echo "Pump.fun Trading Analytics System"
	@echo ""
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'

start: ## Start all services (Redpanda)
	@echo "🐼 Starting Redpanda..."
	docker-compose up -d
	@echo "⏱️  Waiting for Redpanda to be ready..."
	sleep 10
	@echo "✅ All services started!"

run-ingestion: ## Run data ingestion
	@echo "📊 Running data ingestion..."
	python3 data_ingestion.py

run-rsi: ## Run RSI calculator
	@echo "🦀 Starting RSI calculator..."
	cargo run

run-frontend: ## Run NextJS frontend
	@echo "⚛️  Starting frontend dashboard..."
	cd frontend && npm run dev

stop: ## Stop all services
	docker-compose down