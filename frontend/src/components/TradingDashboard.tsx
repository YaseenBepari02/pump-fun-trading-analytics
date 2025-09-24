
'use client';

import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const TOKEN_NAMES: Record<string, string> = {
  'FCuk4XWLR6fAJFTcQoMrm3KeywSt2X6wK4Ufh4Xjpump': 'Token A (FCuk)',
  'HkutG4exp1CxzGaDggWwMgPtQ2hXP2Sesde7WGVcpump': 'Token B (Hkut)',
  '8gQkv453h8zzwBNDvJdtVo74DYX5kqAAog1tdHNypump': 'Token C (8gQk)',
  '6yHorJkrtdKT1u2mwAFoLP9E3xoCUp2s5kqmgMSupump': 'Token D (6yHo)',
  '9jobFsdS15aSwdD3HnfbCpDhmUx5hABkf7qN58LXpump': 'Token E (9job)',
};

const TradingDashboard: React.FC = () => {
  const [selectedToken, setSelectedToken] = useState<string>('');
  const [tokensData, setTokensData] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSampleData = () => {
      const sampleTokens = Object.keys(TOKEN_NAMES);
      const newTokensData: any = {};

      sampleTokens.forEach((address, index) => {
        const priceHistory = Array.from({ length: 50 }, (_, i) => ({
          time: Date.now() - (50 - i) * 60000,
          price: 0.000001 + Math.random() * 0.000009
        }));

        const rsiHistory = Array.from({ length: 50 }, (_, i) => ({
          time: Date.now() - (50 - i) * 60000,
          rsi: 30 + Math.random() * 40
        }));

        newTokensData[address] = {
          address,
          name: TOKEN_NAMES[address],
          priceHistory,
          rsiHistory,
          currentPrice: priceHistory[priceHistory.length - 1].price,
          currentRsi: rsiHistory[rsiHistory.length - 1].rsi,
        };
      });

      setTokensData(newTokensData);
      if (!selectedToken && sampleTokens.length > 0) {
        setSelectedToken(sampleTokens[0]);
      }
      setIsLoading(false);
    };

    loadSampleData();
  }, [selectedToken]);

  const currentTokenData = selectedToken ? tokensData[selectedToken] : null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading trading data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          Crypto Trading Analytics Dashboard
        </h1>

        <div className="mb-8">
          <select
            value={selectedToken}
            onChange={(e) => setSelectedToken(e.target.value)}
            className="block w-full max-w-md mx-auto px-3 py-2 bg-slate-800 border border-gray-600 rounded-md text-white"
          >
            <option value="">Select a token...</option>
            {Object.keys(tokensData).map((address) => (
              <option key={address} value={address}>
                {tokensData[address].name}
              </option>
            ))}
          </select>
        </div>

        {currentTokenData && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-slate-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Current Price</h3>
                <p className="text-3xl font-bold text-blue-400">
                  {currentTokenData.currentPrice.toFixed(8)} SOL
                </p>
              </div>
              <div className="bg-slate-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Current RSI</h3>
                <p className={`text-3xl font-bold $${
                  currentTokenData.currentRsi > 70 ? 'text-red-400' :
                  currentTokenData.currentRsi < 30 ? 'text-green-400' :
                  'text-yellow-400'
                }`}>
                  {currentTokenData.currentRsi.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="mt-6 bg-slate-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-300 mb-4">RSI Indicator Guide</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-400 rounded mr-2"></div>
                  <span className="text-gray-300">Overbought (&gt; 70)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-yellow-400 rounded mr-2"></div>
                  <span className="text-gray-300">Neutral (30-70)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-400 rounded mr-2"></div>
                  <span className="text-gray-300">Oversold (&lt; 30)</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TradingDashboard;