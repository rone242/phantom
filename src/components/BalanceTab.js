import React from 'react';
import { Send, Download, TrendingUp, TrendingDown } from 'lucide-react';
import { tokensData } from '../data/dummyData';

/**
 * BalanceTab component that displays the main wallet balance and quick actions
 * Shows total portfolio value and main SOL balance with send/receive buttons
 */
function BalanceTab({ wallet, showBalance, onSend, onReceive }) {
  /**
   * Calculate total portfolio value from all tokens
   */
  const calculateTotalValue = () => {
    return tokensData.reduce((total, token) => {
      return total + (token.balance * token.price);
    }, 0);
  };

  /**
   * Format currency value for display
   */
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  /**
   * Format token balance for display
   */
  const formatBalance = (balance, decimals = 4) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals
    }).format(balance);
  };

  const totalValue = calculateTotalValue();
  const solToken = tokensData.find(token => token.symbol === 'SOL');
  const dailyChange = 2.34; // Mock daily change percentage
  const isPositiveChange = dailyChange >= 0;

  return (
    <div className="p-6 space-y-6">
      {/* Total Portfolio Value */}
      <div className="text-center space-y-2">
        <div className="text-phantom-text-secondary text-sm font-medium">
          Total Balance
        </div>
        <div className="text-4xl font-bold text-phantom-text">
          {showBalance ? formatCurrency(totalValue) : '••••••'}
        </div>
        <div className={`flex items-center justify-center space-x-1 text-sm ${
          isPositiveChange ? 'text-green-400' : 'text-red-400'
        }`}>
          {isPositiveChange ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span>
            {isPositiveChange ? '+' : ''}{dailyChange}% (24h)
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={onSend}
          className="flex-1 btn-primary flex items-center justify-center space-x-2 py-3 rounded-xl font-medium transition-all duration-200 hover:shadow-phantom"
        >
          <Send className="w-5 h-5" />
          <span>Send</span>
        </button>
        <button
          onClick={onReceive}
          className="flex-1 btn-outline flex items-center justify-center space-x-2 py-3 rounded-xl font-medium transition-all duration-200"
        >
          <Download className="w-5 h-5" />
          <span>Receive</span>
        </button>
      </div>

      {/* Main SOL Balance Card */}
      {solToken && (
        <div className="card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                <span className="text-white font-bold text-sm">SOL</span>
              </div>
              <div>
                <div className="text-phantom-text font-medium">
                  Solana
                </div>
                <div className="text-phantom-text-secondary text-sm">
                  SOL
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-phantom-text font-medium">
                {showBalance ? formatBalance(solToken.balance) : '••••'} SOL
              </div>
              <div className="text-phantom-text-secondary text-sm">
                {showBalance ? formatCurrency(solToken.balance * solToken.price) : '••••'}
              </div>
            </div>
          </div>
          
          {/* Price Change */}
          <div className="flex items-center justify-between pt-2 border-t border-phantom-border">
            <div className="text-phantom-text-secondary text-sm">
              Price: {formatCurrency(solToken.price)}
            </div>
            <div className={`flex items-center space-x-1 text-sm ${
              solToken.change24h >= 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              {solToken.change24h >= 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>
                {solToken.change24h >= 0 ? '+' : ''}{solToken.change24h.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Network Status */}
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-phantom-text font-medium mb-1">
              Network
            </div>
            <div className="text-phantom-text-secondary text-sm">
              {wallet.network || 'Mainnet'}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              wallet.connected ? 'bg-green-400' : 'bg-red-400'
            }`}></div>
            <span className={`text-sm ${
              wallet.connected ? 'text-green-400' : 'text-red-400'
            }`}>
              {wallet.connected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card p-4 text-center">
          <div className="text-phantom-text-secondary text-sm mb-1">
            Tokens
          </div>
          <div className="text-phantom-text font-bold text-lg">
            {tokensData.length}
          </div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-phantom-text-secondary text-sm mb-1">
            NFTs
          </div>
          <div className="text-phantom-text font-bold text-lg">
            0
          </div>
        </div>
      </div>
    </div>
  );
}

export default BalanceTab;