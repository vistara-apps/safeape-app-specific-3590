import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Shield } from 'lucide-react'

export default function Header() {
  return (
    <header className="border-b border-gray-800 bg-dark">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">SafeApe</h1>
              <p className="text-xs sm:text-sm text-gray-400">AI-Powered Trading</p>
            </div>
          </div>
          
          <div className="w-full sm:w-auto">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  )
}