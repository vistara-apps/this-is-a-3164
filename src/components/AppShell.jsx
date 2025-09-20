import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Monitor, Shield } from 'lucide-react';

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-sm border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                <Monitor className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text">GameRig Scout</h1>
                <p className="text-sm text-gray-400 hidden sm:block">Find games that run perfectly on your PC</p>
              </div>
            </div>

            {/* Wallet Connection */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 px-3 py-1 bg-accent/20 rounded-full">
                <Shield className="w-4 h-4 text-accent" />
                <span className="text-sm text-accent font-medium">Premium Features</span>
              </div>
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-700 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400">
            <p className="text-sm">© 2024 GameRig Scout. Find your perfect gaming experience.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}