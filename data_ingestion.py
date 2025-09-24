#!/usr/bin/env python3
"""
Data Ingestion Script for Pump.fun Trading Data
Publishes CSV data to Redpanda/Kafka topics
"""

import pandas as pd
import json
from kafka import KafkaProducer
from kafka.admin import KafkaAdminClient, NewTopic
from kafka.errors import TopicAlreadyExistsError
import time
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def create_topics():
    """Create necessary Kafka topics"""
    admin_client = KafkaAdminClient(
        bootstrap_servers=['localhost:19092'],
        client_id='data_ingestion_admin'
    )

    topics = [
        NewTopic(name='trade-data', num_partitions=3, replication_factor=1),
        NewTopic(name='rsi-data', num_partitions=3, replication_factor=1)
    ]

    try:
        admin_client.create_topics(new_topics=topics, validate_only=False)
        logger.info("Topics created successfully")
    except TopicAlreadyExistsError:
        logger.info("Topics already exist")
    finally:
        admin_client.close()

def publish_trades():
    """Load CSV data and publish to trade-data topic"""

    # Initialize Kafka producer
    producer = KafkaProducer(
        bootstrap_servers=['localhost:19092'],
        value_serializer=lambda x: json.dumps(x).encode('utf-8'),
        client_id='data_ingestion_producer'
    )

    # Load CSV data
    logger.info("Loading trades data from CSV...")
    df = pd.read_csv('trades_data.csv')

    # Sort by block_time to simulate chronological order
    df = df.sort_values('block_time')

    logger.info(f"Publishing {len(df)} trades to trade-data topic...")

    for index, row in df.iterrows():
        # Convert row to dictionary
        trade_data = row.to_dict()

        # Convert numpy types to native Python types for JSON serialization
        trade_data = {k: v.item() if hasattr(v, 'item') else v 
                     for k, v in trade_data.items()}

        # Publish to Kafka
        producer.send('trade-data', value=trade_data)

        if index % 100 == 0:
            logger.info(f"Published {index} trades")

        # Small delay to simulate real-time streaming
        time.sleep(0.01)

    # Ensure all messages are sent
    producer.flush()
    producer.close()
    logger.info("All trades published successfully!")

if __name__ == "__main__":
    logger.info("Starting data ingestion...")
    create_topics()
    time.sleep(2)  # Wait for topics to be ready
    publish_trades()
    logger.info("Data ingestion completed!")