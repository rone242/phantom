import React, { useState, useEffect } from 'react';
import OnboardingScreen from './components/OnboardingScreen';
import WalletScreen from './components/WalletScreen';
import { walletData } from './data/dummyData';

/**
 * Main App component that manages the overall application state
 * and handles navigation between onboarding and wallet screens
 */
function App() {
  // State to track if wallet is set up
  const [isWalletSetup, setIsWalletSetup] = useState(false);
  const [currentWallet, setCurrentWallet] = useState(null);

  // Check if wallet is already set up on component mount
  useEffect(() => {
    // In a real app, this would check localStorage or extension storage
    const savedWallet = localStorage.getItem('phantom_wallet');
    if (savedWallet) {
      setCurrentWallet(JSON.parse(savedWallet));
      setIsWalletSetup(true);
    }
  }, []);

  /**
   * Handle wallet creation with dummy data
   */
  const handleCreateWallet = () => {
    // In a real app, this would generate a new wallet
    const newWallet = {
      ...walletData,
      createdAt: new Date().toISOString()
    };
    
    // Save to localStorage (in real app, would use extension storage)
    localStorage.setItem('phantom_wallet', JSON.stringify(newWallet));
    
    setCurrentWallet(newWallet);
    setIsWalletSetup(true);
  };

  /**
   * Handle wallet import with dummy data
   */
  const handleImportWallet = () => {
    // In a real app, this would import from seed phrase
    const importedWallet = {
      ...walletData,
      imported: true,
      createdAt: new Date().toISOString()
    };
    
    // Save to localStorage (in real app, would use extension storage)
    localStorage.setItem('phantom_wallet', JSON.stringify(importedWallet));
    
    setCurrentWallet(importedWallet);
    setIsWalletSetup(true);
  };

  /**
   * Handle wallet reset (for demo purposes)
   */
  const handleResetWallet = () => {
    localStorage.removeItem('phantom_wallet');
    setCurrentWallet(null);
    setIsWalletSetup(false);
  };

  return (
    <div className="App bg-phantom-darker min-h-screen w-full">
      {!isWalletSetup ? (
        <OnboardingScreen 
          onCreateWallet={handleCreateWallet}
          onImportWallet={handleImportWallet}
        />
      ) : (
        <WalletScreen 
          wallet={currentWallet}
          onResetWallet={handleResetWallet}
        />
      )}
    </div>
  );
}

export default App;