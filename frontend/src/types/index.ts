export interface TradeData {
  block_time: number;
  transaction_signature: string;
  token_address: string;
  is_buy: boolean;
  price_in_sol: number;
  amount_in_sol: number;
  amount_in_token: number;
}

export interface RsiData {
  token_address: string;
  timestamp: number;
  price: number;
  rsi_value: number;
  period: number;
}