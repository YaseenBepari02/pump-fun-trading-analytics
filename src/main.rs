use anyhow::Result;
use rdkafka::{
    consumer::{Consumer, StreamConsumer},
    producer::{FutureProducer, FutureRecord},
    ClientConfig, Message,
};
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, VecDeque};
use std::time::Duration;
use tokio::time::sleep;
use tracing::{info, error, warn};

#[derive(Debug, Deserialize, Clone)]
struct TradeData {
    block_time: i64,
    transaction_signature: String,
    token_address: String,
    is_buy: bool,
    price_in_sol: f64,
    amount_in_sol: i64,
    amount_in_token: i64,
}

#[derive(Debug, Serialize)]
struct RsiData {
    token_address: String,
    timestamp: i64,
    price: f64,
    rsi_value: f64,
    period: u32,
}

struct RsiCalculator {
    period: u32,
    prices: VecDeque<f64>,
    gains: VecDeque<f64>,
    losses: VecDeque<f64>,
}

impl RsiCalculator {
    fn new(period: u32) -> Self {
        Self {
            period,
            prices: VecDeque::new(),
            gains: VecDeque::new(),
            losses: VecDeque::new(),
        }
    }

    fn add_price(&mut self, price: f64) -> Option<f64> {
        if price <= 0.0 {
            return None;
        }

        self.prices.push_back(price);

        if self.prices.len() > 1 {
            let prev_price = self.prices[self.prices.len() - 2];
            let change = price - prev_price;

            if change > 0.0 {
                self.gains.push_back(change);
                self.losses.push_back(0.0);
            } else {
                self.gains.push_back(0.0);
                self.losses.push_back(-change);
            }

            if self.gains.len() > self.period as usize {
                self.gains.pop_front();
                self.losses.pop_front();
            }

            if self.gains.len() == self.period as usize {
                return Some(self.calculate_rsi());
            }
        }

        if self.prices.len() > (self.period as usize + 1) {
            self.prices.pop_front();
        }

        None
    }

    fn calculate_rsi(&self) -> f64 {
        let avg_gain: f64 = self.gains.iter().sum::<f64>() / self.gains.len() as f64;
        let avg_loss: f64 = self.losses.iter().sum::<f64>() / self.losses.len() as f64;

        if avg_loss == 0.0 {
            return 100.0;
        }

        let rs = avg_gain / avg_loss;
        100.0 - (100.0 / (1.0 + rs))
    }
}

#[tokio::main]
async fn main() -> Result<()> {
    tracing_subscriber::fmt::init();

    info!("Starting RSI Calculator Service");

    let consumer: StreamConsumer = ClientConfig::new()
        .set("group.id", "rsi_calculator_group")
        .set("bootstrap.servers", "localhost:19092")
        .set("auto.offset.reset", "earliest")
        .create()?;

    consumer.subscribe(&["trade-data"])?;

    let producer: FutureProducer = ClientConfig::new()
        .set("bootstrap.servers", "localhost:19092")
        .create()?;

    let mut rsi_calculators: HashMap<String, RsiCalculator> = HashMap::new();

    info!("RSI Calculator ready, waiting for trade data...");

    loop {
        match consumer.recv().await {
            Ok(message) => {
                if let Some(payload) = message.payload() {
                    match serde_json::from_slice::<TradeData>(payload) {
                        Ok(trade) => {
                            let calculator = rsi_calculators
                                .entry(trade.token_address.clone())
                                .or_insert_with(|| RsiCalculator::new(14));

                            if let Some(rsi_value) = calculator.add_price(trade.price_in_sol) {
                                let rsi_data = RsiData {
                                    token_address: trade.token_address.clone(),
                                    timestamp: trade.block_time,
                                    price: trade.price_in_sol,
                                    rsi_value,
                                    period: 14,
                                };

                                let rsi_json = serde_json::to_string(&rsi_data)?;
                                let record = FutureRecord::to("rsi-data")
                                    .key(&trade.token_address)
                                    .payload(&rsi_json);

                                match producer.send(record, Duration::from_secs(0)).await {
                                    Ok(_) => {
                                        info!(
                                            "Published RSI {:.2} for token {}",
                                            rsi_value,
                                            trade.token_address
                                        );
                                    }
                                    Err(e) => error!("Failed to publish RSI data: {:?}", e),
                                }
                            }
                        }
                        Err(e) => error!("Failed to deserialize trade data: {:?}", e),
                    }
                }
            }
            Err(e) => {
                error!("Error receiving message: {:?}", e);
                sleep(Duration::from_millis(100)).await;
            }
        }
    }
}