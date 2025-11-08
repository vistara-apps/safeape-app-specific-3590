import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react'

export default function SentimentFeed() {
  const signals = [
    {
      token: 'BONK',
      sentiment: 'bullish',
      score: 85,
      volume: '$2.4M',
      change: '+12.5%',
      time: '5m ago'
    },
    {
      token: 'WIF',
      sentiment: 'neutral',
      score: 55,
      volume: '$1.8M',
      change: '+2.1%',
      time: '12m ago'
    },
    {
      token: 'PEPE',
      sentiment: 'bearish',
      score: 35,
      volume: '$980K',
      change: '-8.3%',
      time: '18m ago'
    },
  ]

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-800">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Live Sentiment Signals</h2>
        
        <div className="space-y-3 sm:space-y-4">
          {signals.map((signal, index) => (
            <div
              key={index}
              className="bg-darker rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-800 hover:border-gray-700 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-base sm:text-lg font-bold">{signal.token.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg">{signal.token}</h3>
                    <p className="text-xs sm:text-sm text-gray-400">{signal.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="text-right">
                    <p className="text-xs sm:text-sm text-gray-400">Volume</p>
                    <p className="font-bold text-sm sm:text-base">{signal.volume}</p>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-xs sm:text-sm text-gray-400">Change</p>
                    <p className={`font-bold text-sm sm:text-base ${
                      signal.change.startsWith('+') ? 'text-secondary' : 'text-danger'
                    }`}>
                      {signal.change}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {signal.sentiment === 'bullish' && (
                      <div className="flex items-center gap-2 bg-secondary/10 px-3 py-2 rounded-lg">
                        <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
                        <span className="text-xs sm:text-sm font-medium text-secondary">{signal.score}</span>
                      </div>
                    )}
                    {signal.sentiment === 'neutral' && (
                      <div className="flex items-center gap-2 bg-gray-700/50 px-3 py-2 rounded-lg">
                        <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                        <span className="text-xs sm:text-sm font-medium text-gray-400">{signal.score}</span>
                      </div>
                    )}
                    {signal.sentiment === 'bearish' && (
                      <div className="flex items-center gap-2 bg-danger/10 px-3 py-2 rounded-lg">
                        <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-danger" />
                        <span className="text-xs sm:text-sm font-medium text-danger">{signal.score}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-800">
        <h3 className="font-bold mb-4 text-base sm:text-lg">How Sentiment Works</h3>
        <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-400">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white mb-1">Bullish (70-100)</p>
              <p>Strong positive sentiment across social media and trading volume</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white mb-1">Neutral (40-69)</p>
              <p>Mixed signals, proceed with caution</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-danger flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white mb-1">Bearish (0-39)</p>
              <p>Negative sentiment, high risk of losses</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}