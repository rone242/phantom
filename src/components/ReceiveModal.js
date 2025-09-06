import React, { useState } from 'react';
import { X, Copy, QrCode, Check, Share } from 'lucide-react';

/**
 * ReceiveModal component that displays wallet address and QR code for receiving tokens
 * Provides options to copy address and share QR code
 */
function ReceiveModal({ onClose, wallet }) {
  const [copied, setCopied] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState('mainnet');

  /**
   * Copy wallet address to clipboard
   */
  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(wallet.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy address:', err);
    }
  };

  /**
   * Share address (dummy function)
   */
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Phantom Wallet Address',
          text: `Send tokens to my Phantom wallet: ${wallet.address}`
        });
      } catch (err) {
        console.error('Failed to share:', err);
      }
    } else {
      // Fallback: copy to clipboard
      handleCopyAddress();
    }
  };

  /**
   * Format address for display
   */
  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 8)}...${address.slice(-8)}`;
  };

  /**
   * Generate QR code placeholder (in real app, would use QR library)
   */
  const generateQRCode = () => {
    // This would typically use a QR code library like qrcode.js
    // For now, we'll show a placeholder
    return (
      <div className="w-48 h-48 bg-white rounded-xl flex items-center justify-center mx-auto">
        <div className="text-center">
          <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-2" />
          <div className="text-gray-600 text-sm">
            QR Code
          </div>
          <div className="text-gray-500 text-xs mt-1">
            {formatAddress(wallet.address)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-phantom-dark rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-phantom-border">
          <h2 className="text-xl font-bold text-phantom-text">
            Receive
          </h2>
          <button
            onClick={onClose}
            className="text-phantom-text-secondary hover:text-phantom-text transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Network Selection */}
          <div>
            <label className="block text-phantom-text font-medium mb-2">
              Network
            </label>
            <select
              value={selectedNetwork}
              onChange={(e) => setSelectedNetwork(e.target.value)}
              className="input-field w-full"
            >
              <option value="mainnet">Solana Mainnet</option>
              <option value="devnet">Solana Devnet</option>
              <option value="testnet">Solana Testnet</option>
            </select>
          </div>

          {/* QR Code */}
          <div className="text-center">
            <div className="mb-4">
              <h3 className="text-phantom-text font-medium mb-2">
                Scan QR Code
              </h3>
              <p className="text-phantom-text-secondary text-sm">
                Share this QR code to receive tokens
              </p>
            </div>
            {generateQRCode()}
          </div>

          {/* Wallet Address */}
          <div>
            <label className="block text-phantom-text font-medium mb-2">
              Your Wallet Address
            </label>
            <div className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-phantom-text-secondary text-sm">
                  Address
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleShare}
                    className="text-phantom-text-secondary hover:text-phantom-primary transition-colors"
                    title="Share address"
                  >
                    <Share className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCopyAddress}
                    className="text-phantom-text-secondary hover:text-phantom-primary transition-colors"
                    title="Copy address"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-green-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              <div className="text-phantom-text font-mono text-sm break-all bg-phantom-darker p-3 rounded-lg">
                {wallet.address}
              </div>
              {copied && (
                <div className="mt-2 text-green-400 text-sm text-center">
                  Address copied to clipboard!
                </div>
              )}
            </div>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopyAddress}
            className="w-full btn-primary py-3 rounded-xl font-medium flex items-center justify-center space-x-2"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                <span>Copy Address</span>
              </>
            )}
          </button>

          {/* Important Notes */}
          <div className="card p-4 bg-phantom-darker border border-yellow-400/20">
            <h4 className="text-phantom-text font-medium mb-2 flex items-center space-x-2">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span>Important</span>
            </h4>
            <ul className="text-phantom-text-secondary text-sm space-y-1">
              <li>• Only send Solana (SOL) and SPL tokens to this address</li>
              <li>• Sending other cryptocurrencies may result in permanent loss</li>
              <li>• Always verify the network matches the sender's network</li>
              <li>• This is a demo wallet with dummy data only</li>
            </ul>
          </div>

          {/* Supported Tokens */}
          <div>
            <h4 className="text-phantom-text font-medium mb-3">
              Supported Tokens
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { symbol: 'SOL', name: 'Solana', color: 'from-purple-400 to-pink-400' },
                { symbol: 'USDC', name: 'USD Coin', color: 'from-blue-400 to-blue-600' },
                { symbol: 'BONK', name: 'Bonk', color: 'from-orange-400 to-red-400' },
                { symbol: 'RAY', name: 'Raydium', color: 'from-green-400 to-blue-400' }
              ].map((token) => (
                <div key={token.symbol} className="flex items-center space-x-2 p-2 rounded-lg bg-phantom-darker">
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${token.color} flex items-center justify-center`}>
                    <span className="text-white font-bold text-xs">
                      {token.symbol.slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <div className="text-phantom-text text-sm font-medium">
                      {token.symbol}
                    </div>
                    <div className="text-phantom-text-secondary text-xs">
                      {token.name}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReceiveModal;