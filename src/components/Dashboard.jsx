import { TrendingUp, Shield, Activity, DollarSign } from 'lucide-react'
import StatCard from './StatCard'
import PositionCard from './PositionCard'

export default function Dashboard() {
  const stats = [
    { icon: DollarSign, label: 'Portfolio Value', value: '$0.00', change: '+0%', positive: true },
    { icon: TrendingUp, label: 'Active Positions', value: '0', change: 'No trades yet', positive: true },
    { icon: Shield, label: 'Protected Trades', value: '0', change: 'AI monitoring', positive: true },
    { icon: Activity, label: '24h Volume', value: '$0.00', change: 'Start trading', positive: true },
  ]

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="bg-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-gray-800">
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Active Positions</h2>
        <div className="text-center py-8 sm:py-12">
          <Shield className="w-12 h-12 sm:w-16 sm:h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-sm sm:text-base">No active positions</p>
          <p className="text-gray-500 text-xs sm:text-sm mt-2">Connect your wallet and start trading</p>
        </div>
      </div>

      <div className="bg-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-gray-800">
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Recent Activity</h2>
        <div className="text-center py-8 sm:py-12">
          <Activity className="w-12 h-12 sm:w-16 sm:h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-sm sm:text-base">No recent activity</p>
        </div>
      </div>
    </div>
  )
}