import { useState } from 'react'
import { Shield, Bell, AlertTriangle } from 'lucide-react'

export default function ProtectionSettings() {
  const [stopLoss, setStopLoss] = useState(20)
  const [takeProfit, setTakeProfit] = useState(50)
  const [rugPullProtection, setRugPullProtection] = useState(true)
  const [sentimentAlerts, setSentimentAlerts] = useState(true)

  return (
    <div className="max-w-2xl mx-auto space-y-4 sm:space-y-6">
      <div className="bg-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-gray-800">
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
          <h2 className="text-xl sm:text-2xl font-bold">AI Protection Settings</h2>
        </div>

        <div className="space-y-6 sm:space-y-8">
          <div>
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <label className="font-medium text-sm sm:text-base">Stop Loss (%)</label>
              <span className="text-lg sm:text-xl font-bold text-danger">-{stopLoss}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs sm:text-sm text-gray-400 mt-2">
              Automatically sell when position drops by {stopLoss}%
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <label className="font-medium text-sm sm:text-base">Take Profit (%)</label>
              <span className="text-lg sm:text-xl font-bold text-secondary">+{takeProfit}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="200"
              value={takeProfit}
              onChange={(e) => setTakeProfit(e.target.value)}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs sm:text-sm text-gray-400 mt-2">
              Automatically sell when position gains {takeProfit}%
            </p>
          </div>

          <div className="border-t border-gray-800 pt-6 sm:pt-8">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                <div>
                  <p className="font-medium text-sm sm:text-base">Rug Pull Protection</p>
                  <p className="text-xs sm:text-sm text-gray-400">Monitor liquidity and contract changes</p>
                </div>
              </div>
              <button
                onClick={() => setRugPullProtection(!rugPullProtection)}
                className={`w-12 h-6 sm:w-14 sm:h-7 rounded-full transition-colors flex-shrink-0 ${
                  rugPullProtection ? 'bg-primary' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full transition-transform ${
                    rugPullProtection ? 'translate-x-6 sm:translate-x-7' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                <div>
                  <p className="font-medium text-sm sm:text-base">Sentiment Alerts</p>
                  <p className="text-xs sm:text-sm text-gray-400">Get notified of major sentiment shifts</p>
                </div>
              </div>
              <button
                onClick={() => setSentimentAlerts(!sentimentAlerts)}
                className={`w-12 h-6 sm:w-14 sm:h-7 rounded-full transition-colors flex-shrink-0 ${
                  sentimentAlerts ? 'bg-primary' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full transition-transform ${
                    sentimentAlerts ? 'translate-x-6 sm:translate-x-7' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-800">
        <h3 className="font-bold mb-4 text-base sm:text-lg">Protection Features</h3>
        <ul className="space-y-3 text-xs sm:text-sm text-gray-400">
          <li className="flex items-start gap-3">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
            <span>24/7 AI monitoring of all your positions</span>
          </li>
          <li className="flex items-start gap-3">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
            <span>Automatic execution of stop-loss and take-profit orders</span>
          </li>
          <li className="flex items-start gap-3">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
            <span>Real-time rug pull detection and alerts</span>
          </li>
          <li className="flex items-start gap-3">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
            <span>Sentiment-based risk warnings</span>
          </li>
        </ul>
      </div>
    </div>
  )
}