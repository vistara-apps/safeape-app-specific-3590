import { useState } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import TradingPanel from './components/TradingPanel'
import SentimentFeed from './components/SentimentFeed'
import ProtectionSettings from './components/ProtectionSettings'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-darker">
      <Header />
      
      <nav className="border-b border-gray-800">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto">
            {['dashboard', 'trade', 'sentiment', 'protection'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 sm:px-6 py-4 text-sm sm:text-base font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'trade' && <TradingPanel />}
        {activeTab === 'sentiment' && <SentimentFeed />}
        {activeTab === 'protection' && <ProtectionSettings />}
      </main>
    </div>
  )
}

export default App