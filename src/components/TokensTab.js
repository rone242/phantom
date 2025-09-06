import React, { useState } from 'react';
import { Search, TrendingUp, TrendingDown, Send } from 'lucide-react';
import { tokensData } from '../data/dummyData';

/**
 * TokensTab component that displays all tokens in the wallet
 * Shows token balances, prices, and 24h changes with search functionality
 */
function TokensTab({ showBalance, onSend }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('balance'); // balance, name, price, change

  /**
   * Filter tokens based on search term
   */
  const filteredTokens = tokensData.filter(token =>
    token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    token.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /**
   * Sort tokens based on selected criteria
   */
  const sortedTokens = [...filteredTokens].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'price':
        return b.price - a.price;
      case 'change':
        return b.change24h - a.change24h;
      case 'balance':
      default:
        return (b.balance * b.price) - (a.balance * a.price);
    }
  });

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

  /**
   * Get token icon component or placeholder
   */
  const getTokenIcon = (token) => {
    const iconColors = {
      'SOL': 'from-purple-400 to-pink-400',
      'USDC': 'from-blue-400 to-blue-600',
      'BONK': 'from-orange-400 to-red-400',
      'RAY': 'from-green-400 to-blue-400',
      'SRM': 'from-gray-400 to-gray-600'
    };

    return (
      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${
        iconColors[token.symbol] || 'from-gray-400 to-gray-600'
      } flex items-center justify-center`}>
        <span className="text-white font-bold text-sm">
          {token.symbol.slice(0, 3)}
        </span>
      </div>
    );
  };

  return (
    <div className="p-4 space-y-4">
      {/* Search and Sort */}
      <div className="space-y-3">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-phantom-text-secondary w-5 h-5" />
          <input
            type="text"
            placeholder="Search tokens..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10 w-full"
          />
        </div>

        {/* Sort Options */}
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { id: 'balance', label: 'Balance' },
            { id: 'name', label: 'Name' },
            { id: 'price', label: 'Price' },
            { id: 'change', label: '24h Change' }
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setSortBy(option.id)}
              className={`px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                sortBy === option.id
                  ? 'bg-phantom-primary text-white'
                  : 'bg-phantom-dark text-phantom-text-secondary hover:text-phantom-text'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tokens List */}
      <div className="space-y-2">
        {sortedTokens.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-phantom-text-secondary">
              {searchTerm ? 'No tokens found' : 'No tokens in wallet'}
            </div>
          </div>
        ) : (
          sortedTokens.map((token) => {
            const tokenValue = token.balance * token.price;
            const isPositiveChange = token.change24h >= 0;

            return (
              <div key={token.id} className="card p-4 hover:bg-phantom-dark transition-colors">
                <div className="flex items-center justify-between">
                  {/* Token Info */}
                  <div className="flex items-center space-x-3 flex-1">
                    {getTokenIcon(token)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-phantom-text font-medium">
                          {token.name}
                        </span>
                        <span className="text-phantom-text-secondary text-sm">
                          {token.symbol}
                        </span>
                      </div>
                      <div className="text-phantom-text-secondary text-sm">
                        {formatCurrency(token.price)}
                      </div>
                    </div>
                  </div>

                  {/* Balance and Value */}
                  <div className="text-right flex-shrink-0">
                    <div className="text-phantom-text font-medium">
                      {showBalance ? formatBalance(token.balance) : '••••'}
                    </div>
                    <div className="text-phantom-text-secondary text-sm">
                      {showBalance ? formatCurrency(tokenValue) : '••••'}
                    </div>
                  </div>

                  {/* 24h Change */}
                  <div className="text-right flex-shrink-0 ml-4">
                    <div className={`flex items-center space-x-1 text-sm ${
                      isPositiveChange ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {isPositiveChange ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      <span>
                        {isPositiveChange ? '+' : ''}{token.change24h.toFixed(2)}%
                      </span>
                    </div>
                    <button
                      onClick={onSend}
                      className="mt-1 p-1 text-phantom-text-secondary hover:text-phantom-primary transition-colors"
                      title="Send token"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Total Portfolio Summary */}
      {sortedTokens.length > 0 && (
        <div className="card p-4 bg-phantom-dark border border-phantom-primary/20">
          <div className="flex items-center justify-between">
            <div className="text-phantom-text font-medium">
              Total Portfolio Value
            </div>
            <div className="text-right">
              <div className="text-phantom-text font-bold text-lg">
                {showBalance ? formatCurrency(
                  sortedTokens.reduce((total, token) => total + (token.balance * token.price), 0)
                ) : '••••••'}
              </div>
              <div className="text-phantom-text-secondary text-sm">
                {sortedTokens.length} tokens
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TokensTab;