import React from 'react';
import { Wallet, Download, Sparkles } from 'lucide-react';

/**
 * OnboardingScreen component that displays the initial wallet setup options
 * Mimics Phantom Wallet's onboarding interface
 */
function OnboardingScreen({ onCreateWallet, onImportWallet }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-phantom-darker p-6">
      {/* Phantom Logo and Title */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-gradient-to-br from-phantom-primary to-phantom-secondary rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-phantom">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-phantom-text mb-2">
          Phantom Wallet Clone
        </h1>
        <p className="text-phantom-text-secondary text-lg">
          A friendly crypto wallet on Solana
        </p>
      </div>

      {/* Welcome Message */}
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-phantom-text mb-3">
          Welcome to Phantom
        </h2>
        <p className="text-phantom-text-secondary max-w-sm">
          Let's get started by creating a new wallet or importing an existing one.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm space-y-4">
        {/* Create New Wallet Button */}
        <button
          onClick={onCreateWallet}
          className="w-full btn-primary flex items-center justify-center space-x-3 py-4 text-lg font-medium rounded-xl transition-all duration-200 hover:shadow-phantom"
        >
          <Wallet className="w-6 h-6" />
          <span>Create a new wallet</span>
        </button>

        {/* Import Existing Wallet Button */}
        <button
          onClick={onImportWallet}
          className="w-full btn-outline flex items-center justify-center space-x-3 py-4 text-lg font-medium rounded-xl transition-all duration-200"
        >
          <Download className="w-6 h-6" />
          <span>Import existing wallet</span>
        </button>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center">
        <p className="text-phantom-text-secondary text-sm">
          This is a demo version with dummy data only
        </p>
        <p className="text-phantom-text-secondary text-xs mt-2">
          No real blockchain connections are made
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-phantom-primary opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-phantom-secondary opacity-10 rounded-full blur-3xl"></div>
    </div>
  );
}

export default OnboardingScreen;