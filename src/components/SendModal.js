import React, { useState } from 'react';
import { X, ArrowRight, AlertCircle, Check } from 'lucide-react';
import { tokensData } from '../data/dummyData';

/**
 * SendModal component that handles sending tokens
 * Provides a form to select token, enter recipient and amount with validation
 */
function SendModal({ onClose, wallet }) {
  const [step, setStep] = useState(1); // 1: form, 2: confirm, 3: success
  const [selectedToken, setSelectedToken] = useState(tokensData[0]);
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const [errors, setErrors] = useState({});

  /**
   * Validate form inputs
   */
  const validateForm = () => {
    const newErrors = {};

    // Validate recipient address
    if (!recipient.trim()) {
      newErrors.recipient = 'Recipient address is required';
    } else if (recipient.length < 32) {
      newErrors.recipient = 'Invalid Solana address';
    }

    // Validate amount
    if (!amount.trim()) {
      newErrors.amount = 'Amount is required';
    } else {
      const numAmount = parseFloat(amount);
      if (isNaN(numAmount) || numAmount <= 0) {
        newErrors.amount = 'Amount must be greater than 0';
      } else if (numAmount > selectedToken.balance) {
        newErrors.amount = 'Insufficient balance';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setStep(2);
    }
  };

  /**
   * Handle transaction confirmation
   */
  const handleConfirm = () => {
    // Simulate transaction processing
    setStep(3);
    setTimeout(() => {
      onClose();
    }, 2000);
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
   * Format address for display
   */
  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 8)}...${address.slice(-8)}`;
  };

  /**
   * Get token icon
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
      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${
        iconColors[token.symbol] || 'from-gray-400 to-gray-600'
      } flex items-center justify-center`}>
        <span className="text-white font-bold text-xs">
          {token.symbol.slice(0, 3)}
        </span>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-phantom-dark rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-phantom-border">
          <h2 className="text-xl font-bold text-phantom-text">
            {step === 1 ? 'Send' : step === 2 ? 'Confirm Transaction' : 'Transaction Sent'}
          </h2>
          <button
            onClick={onClose}
            className="text-phantom-text-secondary hover:text-phantom-text transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Step 1: Form */}
        {step === 1 && (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Token Selection */}
            <div>
              <label className="block text-phantom-text font-medium mb-2">
                Token
              </label>
              <div className="relative">
                <select
                  value={selectedToken.id}
                  onChange={(e) => {
                    const token = tokensData.find(t => t.id === e.target.value);
                    setSelectedToken(token);
                  }}
                  className="input-field w-full appearance-none pr-10"
                >
                  {tokensData.map((token) => (
                    <option key={token.id} value={token.id}>
                      {token.name} ({token.symbol}) - {token.balance.toFixed(4)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-2 text-sm text-phantom-text-secondary">
                Balance: {selectedToken.balance.toFixed(4)} {selectedToken.symbol}
              </div>
            </div>

            {/* Recipient Address */}
            <div>
              <label className="block text-phantom-text font-medium mb-2">
                Recipient Address
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Enter Solana address..."
                className={`input-field w-full ${
                  errors.recipient ? 'border-red-400' : ''
                }`}
              />
              {errors.recipient && (
                <div className="mt-1 text-red-400 text-sm flex items-center space-x-1">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.recipient}</span>
                </div>
              )}
            </div>

            {/* Amount */}
            <div>
              <label className="block text-phantom-text font-medium mb-2">
                Amount
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  step="any"
                  min="0"
                  className={`input-field w-full pr-20 ${
                    errors.amount ? 'border-red-400' : ''
                  }`}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-phantom-text-secondary">
                  {selectedToken.symbol}
                </div>
              </div>
              {amount && !errors.amount && (
                <div className="mt-1 text-phantom-text-secondary text-sm">
                  ≈ {formatCurrency(parseFloat(amount) * selectedToken.price)}
                </div>
              )}
              {errors.amount && (
                <div className="mt-1 text-red-400 text-sm flex items-center space-x-1">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.amount}</span>
                </div>
              )}
              <button
                type="button"
                onClick={() => setAmount(selectedToken.balance.toString())}
                className="mt-2 text-phantom-primary text-sm hover:underline"
              >
                Use Max
              </button>
            </div>

            {/* Memo (Optional) */}
            <div>
              <label className="block text-phantom-text font-medium mb-2">
                Memo (Optional)
              </label>
              <input
                type="text"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="Add a note..."
                className="input-field w-full"
                maxLength={100}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full btn-primary py-3 rounded-xl font-medium flex items-center justify-center space-x-2"
            >
              <span>Review Transaction</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        )}

        {/* Step 2: Confirmation */}
        {step === 2 && (
          <div className="p-6 space-y-6">
            {/* Transaction Summary */}
            <div className="card p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-phantom-text-secondary">Sending</span>
                <div className="flex items-center space-x-2">
                  {getTokenIcon(selectedToken)}
                  <span className="text-phantom-text font-medium">
                    {amount} {selectedToken.symbol}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-phantom-text-secondary">To</span>
                <span className="text-phantom-text font-mono text-sm">
                  {formatAddress(recipient)}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-phantom-text-secondary">Value</span>
                <span className="text-phantom-text">
                  {formatCurrency(parseFloat(amount) * selectedToken.price)}
                </span>
              </div>
              
              {memo && (
                <div className="flex items-center justify-between">
                  <span className="text-phantom-text-secondary">Memo</span>
                  <span className="text-phantom-text text-sm">
                    {memo}
                  </span>
                </div>
              )}
              
              <div className="border-t border-phantom-border pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-phantom-text-secondary">Network Fee</span>
                  <span className="text-phantom-text">~0.000005 SOL</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 btn-outline py-3 rounded-xl font-medium"
              >
                Back
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 btn-primary py-3 rounded-xl font-medium"
              >
                Send Transaction
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div className="p-6 text-center space-y-6">
            <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-white" />
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-phantom-text mb-2">
                Transaction Sent!
              </h3>
              <p className="text-phantom-text-secondary">
                Your transaction has been submitted to the network.
              </p>
            </div>
            
            <div className="card p-4">
              <div className="text-phantom-text-secondary text-sm mb-1">
                Transaction Signature
              </div>
              <div className="text-phantom-text font-mono text-xs break-all">
                5KJp7z8...dummy...signature...xyz123
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SendModal;