export default function StatCard({ icon: Icon, label, value, change, positive }) {
  return (
    <div className="bg-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-800 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center">
          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
        </div>
      </div>
      <p className="text-xs sm:text-sm text-gray-400 mb-1 sm:mb-2">{label}</p>
      <p className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2">{value}</p>
      <p className={`text-xs sm:text-sm ${positive ? 'text-secondary' : 'text-gray-500'}`}>
        {change}
      </p>
    </div>
  )
}