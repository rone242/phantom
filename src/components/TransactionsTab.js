import React, { useState } from 'react';
import { Search, ArrowUpRight, ArrowDownLeft, Repeat, ExternalLink, Filter } from 'lucide-react';
import { transactionsData } from '../data/dummyData';

/**
 * TransactionsTab component that displays transaction history
 * Shows send, receive, and swap transactions with filtering and search
 */
function TransactionsTab({ showBalance }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, send, receive, swap

  /**
   * Filter transactions based on search term and type
   */
  const filteredTransactions = transactionsData.filter(tx => {
    const matchesSearch = 
      tx.token.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.to.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.signature.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || tx.type === filterType;
    
    return matchesSearch && matchesType;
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
   * Format token amount for display
   */
  const formatAmount = (amount, decimals = 4) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals
    }).format(amount);
  };

  /**
   * Format address for display (show first 4 and last 4 characters)
   */
  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  /**
   * Format timestamp for display
   */
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      const minutes = Math.floor(diffInHours * 60);
      return `${minutes}m ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      const days = Math.floor(diffInHours / 24);
      return `${days}d ago`;
    }
  };

  /**
   * Get transaction icon based on type
   */
  const getTransactionIcon = (type) => {
    switch (type) {
      case 'send':
        return <ArrowUpRight className="w-5 h-5 text-red-400" />;
      case 'receive':
        return <ArrowDownLeft className="w-5 h-5 text-green-400" />;
      case 'swap':
        return <Repeat className="w-5 h-5 text-blue-400" />;
      default:
        return <ArrowUpRight className="w-5 h-5 text-phantom-text-secondary" />;
    }
  };

  /**
   * Get transaction color based on type
   */
  const getTransactionColor = (type) => {
    switch (type) {
      case 'send':
        return 'text-red-400';
      case 'receive':
        return 'text-green-400';
      case 'swap':
        return 'text-blue-400';
      default:
        return 'text-phantom-text';
    }
  };

  /**
   * Open transaction in explorer (dummy function)
   */
  const openInExplorer = (signature) => {
    // In a real app, this would open Solscan or similar
    console.log('Opening transaction:', signature);
  };

  return (
    <div className="p-4 space-y-4">
      {/* Search and Filter */}
      <div className="space-y-3">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-phantom-text-secondary w-5 h-5" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10 w-full"
          />
        </div>

        {/* Filter Options */}
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-phantom-text-secondary" />
          <div className="flex space-x-2 overflow-x-auto">
            {[
              { id: 'all', label: 'All' },
              { id: 'send', label: 'Sent' },
              { id: 'receive', label: 'Received' },
              { id: 'swap', label: 'Swapped' }
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => setFilterType(option.id)}
                className={`px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  filterType === option.id
                    ? 'bg-phantom-primary text-white'
                    : 'bg-phantom-dark text-phantom-text-secondary hover:text-phantom-text'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-2">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-phantom-text-secondary">
              {searchTerm || filterType !== 'all' ? 'No transactions found' : 'No transactions yet'}
            </div>
            <div className="text-phantom-text-secondary text-sm mt-1">
              {searchTerm || filterType !== 'all' ? 'Try adjusting your search or filter' : 'Your transaction history will appear here'}
            </div>
          </div>
        ) : (
          filteredTransactions.map((tx) => (
            <div key={tx.id} className="card p-4 hover:bg-phantom-dark transition-colors">
              <div className="flex items-center space-x-3">
                {/* Transaction Icon */}
                <div className="flex-shrink-0">
                  {getTransactionIcon(tx.type)}
                </div>

                {/* Transaction Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-phantom-text font-medium capitalize">
                        {tx.type}
                      </span>
                      <span className="text-phantom-text-secondary text-sm">
                        {tx.token}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className={`font-medium ${
                        tx.type === 'receive' ? 'text-green-400' : getTransactionColor(tx.type)
                      }`}>
                        {tx.type === 'receive' ? '+' : '-'}{formatAmount(tx.amount)} {tx.token}
                      </div>
                      <div className="text-phantom-text-secondary text-sm">
                        {showBalance ? formatCurrency(tx.usdValue) : '••••'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="text-phantom-text-secondary">
                      {tx.type === 'send' ? 'To' : 'From'}: {formatAddress(tx.type === 'send' ? tx.to : tx.from)}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-phantom-text-secondary">
                        {formatTime(tx.timestamp)}
                      </span>
                      <button
                        onClick={() => openInExplorer(tx.signature)}
                        className="text-phantom-text-secondary hover:text-phantom-primary transition-colors"
                        title="View in explorer"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Transaction Summary */}
      {filteredTransactions.length > 0 && (
        <div className="card p-4 bg-phantom-dark border border-phantom-primary/20">
          <div className="text-center">
            <div className="text-phantom-text font-medium mb-1">
              {filteredTransactions.length} Transaction{filteredTransactions.length !== 1 ? 's' : ''}
            </div>
            <div className="text-phantom-text-secondary text-sm">
              {filterType === 'all' ? 'All activity' : `${filterType} transactions`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionsTab;