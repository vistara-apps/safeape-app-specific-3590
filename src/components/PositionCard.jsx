import { TrendingUp, TrendingDown } from 'lucide-react'

export default function PositionCard({ token, amount, value, change, positive }) {
  return (
    <div className="bg-darker rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-800 hover:border-gray-700 transition-colors">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center">
            <span className="text-base sm:text-lg font-bold">{token.charAt(0)}</span>
          </div>
          <div>
            <h3 className="font-bold text-sm sm:text-base">{token}</h3>
            <p className="text-xs sm:text-sm text-gray-400">{amount}</p>
          </div>
        </div>
        {positive ? (
          <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-secondary" />
        ) : (
          <TrendingDown className="w-5 h-5 sm:w-6 sm:h-6 text-danger" />
        )}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-base sm:text-lg font-bold">{value}</span>
        <span className={`text-xs sm:text-sm font-medium ${positive ? 'text-secondary' : 'text-danger'}`}>
          {change}
        </span>
      </div>
    </div>
  )
}