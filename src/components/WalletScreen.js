import React, { useState } from 'react';
import { Settings, Copy, Eye, EyeOff } from 'lucide-react';
import BalanceTab from './BalanceTab';
import TokensTab from './TokensTab';
import TransactionsTab from './TransactionsTab';
import SendModal from './SendModal';
import ReceiveModal from './ReceiveModal';

/**
 * Main wallet screen component that manages tab navigation and modals
 * Displays wallet balance, tokens, and transactions with Phantom-like UI
 */
function WalletScreen({ wallet, onResetWallet }) {
  const [activeTab, setActiveTab] = useState('balance');
  const [showSendModal, setShowSendModal] = useState(false);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [addressCopied, setAddressCopied] = useState(false);

  /**
   * Copy wallet address to clipboard
   */
  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(wallet.address);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy address:', err);
    }
  };

  /**
   * Format wallet address for display (show first 4 and last 4 characters)
   */
  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  return (
    <div className="bg-phantom-darker min-h-screen w-full relative">
      {/* Header */}
      <div className="bg-phantom-dark border-b border-phantom-border p-4">
        <div className="flex items-center justify-between">
          {/* Wallet Info */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-phantom-primary to-phantom-secondary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                {wallet.address?.slice(0, 2).toUpperCase()}
              </span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-phantom-text font-medium">
                  Wallet 1
                </span>
                <button
                  onClick={handleCopyAddress}
                  className="text-phantom-text-secondary hover:text-phantom-text transition-colors"
                  title="Copy address"
                >
                  <Copy className="w-4 h-4" />
                </button>
                {addressCopied && (
                  <span className="text-phantom-primary text-xs">Copied!</span>
                )}
              </div>
              <div className="text-phantom-text-secondary text-sm">
                {formatAddress(wallet.address)}
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-2 text-phantom-text-secondary hover:text-phantom-text transition-colors"
              title={showBalance ? 'Hide balance' : 'Show balance'}
            >
              {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
            <button
              onClick={onResetWallet}
              className="p-2 text-phantom-text-secondary hover:text-phantom-text transition-colors"
              title="Reset wallet (demo)"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-phantom-dark border-b border-phantom-border">
        <div className="flex">
          {[
            { id: 'balance', label: 'Balance' },
            { id: 'tokens', label: 'Tokens' },
            { id: 'transactions', label: 'Activity' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-4 px-6 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-phantom-primary border-b-2 border-phantom-primary'
                  : 'text-phantom-text-secondary hover:text-phantom-text'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1">
        {activeTab === 'balance' && (
          <BalanceTab
            wallet={wallet}
            showBalance={showBalance}
            onSend={() => setShowSendModal(true)}
            onReceive={() => setShowReceiveModal(true)}
          />
        )}
        {activeTab === 'tokens' && (
          <TokensTab
            showBalance={showBalance}
            onSend={() => setShowSendModal(true)}
          />
        )}
        {activeTab === 'transactions' && (
          <TransactionsTab showBalance={showBalance} />
        )}
      </div>

      {/* Modals */}
      {showSendModal && (
        <SendModal
          onClose={() => setShowSendModal(false)}
          wallet={wallet}
        />
      )}
      {showReceiveModal && (
        <ReceiveModal
          onClose={() => setShowReceiveModal(false)}
          wallet={wallet}
        />
      )}
    </div>
  );
}

export default WalletScreen;