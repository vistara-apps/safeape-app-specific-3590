import { useState } from 'react'
import { ArrowDownUp, TrendingUp, Shield } from 'lucide-react'

export default function TradingPanel() {
  const [tradeType, setTradeType] = useState('buy')
  const [amount, setAmount] = useState('')
  const [token, setToken] = useState('')

  const handleTrade = () => {
    console.log('Trade executed:', { tradeType, amount, token })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-gray-800">
        <h2 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8">Quick Trade</h2>
        
        <div className="flex gap-2 sm:gap-4 mb-6 sm:mb-8">
          <button
            onClick={() => setTradeType('buy')}
            className={`flex-1 py-3 sm:py-4 rounded-lg sm:rounded-xl font-medium transition-all text-sm sm:text-base ${
              tradeType === 'buy'
                ? 'bg-secondary text-white'
                : 'bg-darker text-gray-400 hover:text-white'
            }`}
          >
            Buy
          </button>
          <button
            onClick={() => setTradeType('sell')}
            className={`flex-1 py-3 sm:py-4 rounded-lg sm:rounded-xl font-medium transition-all text-sm sm:text-base ${
              tradeType === 'sell'
                ? 'bg-danger text-white'
                : 'bg-darker text-gray-400 hover:text-white'
            }`}
          >
            Sell
          </button>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <div>
            <label className="block text-xs sm:text-sm text-gray-400 mb-2">Token Address</label>
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter Solana token address"
              className="w-full bg-darker border border-gray-700 rounded-lg sm:rounded-xl px-4 py-3 sm:py-4 text-sm sm:text-base focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-sm text-gray-400 mb-2">Amount (SOL)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-darker border border-gray-700 rounded-lg sm:rounded-xl px-4 py-3 sm:py-4 text-sm sm:text-base focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="bg-darker rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              <h3 className="font-medium text-sm sm:text-base">AI Protection Active</h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
              <li>• Automatic stop-loss at -20%</li>
              <li>• Real-time sentiment monitoring</li>
              <li>• Rug pull detection enabled</li>
            </ul>
          </div>

          <button
            onClick={handleTrade}
            disabled={!token || !amount}
            className="w-full bg-primary hover:bg-primary/90 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold py-3 sm:py-4 rounded-lg sm:rounded-xl transition-all text-sm sm:text-base"
          >
            {tradeType === 'buy' ? 'Buy Token' : 'Sell Token'}
          </button>
        </div>
      </div>

      <div className="mt-6 sm:mt-8 bg-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-800">
        <h3 className="font-bold mb-4 text-base sm:text-lg">Trading Tips</h3>
        <ul className="space-y-3 text-xs sm:text-sm text-gray-400">
          <li className="flex items-start gap-3">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-secondary flex-shrink-0 mt-0.5" />
            <span>Start with small amounts to test the waters</span>
          </li>
          <li className="flex items-start gap-3">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
            <span>AI monitors your positions 24/7 for protection</span>
          </li>
          <li className="flex items-start gap-3">
            <ArrowDownUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0 mt-0.5" />
            <span>Check sentiment feed before trading</span>
          </li>
        </ul>
      </div>
    </div>
  )
}