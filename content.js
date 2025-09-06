/**
 * Content script for Phantom Wallet Chrome Extension
 * Injected into web pages to enable wallet interactions
 * This is a basic boilerplate for web3 wallet functionality
 */

// Check if we're already injected to avoid duplicate injection
if (!window.phantomWalletInjected) {
  window.phantomWalletInjected = true;

  console.log('Phantom Wallet Content Script Loaded');

  /**
   * Phantom Wallet Provider Class
   * Mimics the real Phantom wallet provider interface
   */
  class PhantomWalletProvider {
    constructor() {
      this.isPhantom = true;
      this.isConnected = false;
      this.publicKey = null;
      this._events = {};
    }

    /**
     * Connect to the wallet (dummy implementation)
     */
    async connect(options = {}) {
      console.log('Phantom Wallet: Connect requested', options);
      
      try {
        // In a real wallet, this would show a connection popup
        // For demo purposes, we'll simulate a connection
        const response = await this._sendMessage({
          type: 'CONNECT_WALLET',
          data: options
        });

        if (response.success) {
          this.isConnected = true;
          this.publicKey = response.data.publicKey;
          
          // Emit connect event
          this._emit('connect', this.publicKey);
          
          return { publicKey: this.publicKey };
        } else {
          throw new Error(response.error || 'Connection failed');
        }
      } catch (error) {
        console.error('Phantom Wallet: Connection error', error);
        throw error;
      }
    }

    /**
     * Disconnect from the wallet
     */
    async disconnect() {
      console.log('Phantom Wallet: Disconnect requested');
      
      this.isConnected = false;
      this.publicKey = null;
      
      // Emit disconnect event
      this._emit('disconnect');
    }

    /**
     * Sign a transaction (dummy implementation)
     */
    async signTransaction(transaction) {
      console.log('Phantom Wallet: Sign transaction requested', transaction);
      
      if (!this.isConnected) {
        throw new Error('Wallet not connected');
      }

      try {
        const response = await this._sendMessage({
          type: 'SIGN_TRANSACTION',
          data: { transaction }
        });

        if (response.success) {
          return response.data.signedTransaction;
        } else {
          throw new Error(response.error || 'Transaction signing failed');
        }
      } catch (error) {
        console.error('Phantom Wallet: Transaction signing error', error);
        throw error;
      }
    }

    /**
     * Sign multiple transactions
     */
    async signAllTransactions(transactions) {
      console.log('Phantom Wallet: Sign all transactions requested', transactions);
      
      if (!this.isConnected) {
        throw new Error('Wallet not connected');
      }

      try {
        const response = await this._sendMessage({
          type: 'SIGN_ALL_TRANSACTIONS',
          data: { transactions }
        });

        if (response.success) {
          return response.data.signedTransactions;
        } else {
          throw new Error(response.error || 'Transaction signing failed');
        }
      } catch (error) {
        console.error('Phantom Wallet: All transactions signing error', error);
        throw error;
      }
    }

    /**
     * Sign a message
     */
    async signMessage(message, display = 'utf8') {
      console.log('Phantom Wallet: Sign message requested', { message, display });
      
      if (!this.isConnected) {
        throw new Error('Wallet not connected');
      }

      try {
        const response = await this._sendMessage({
          type: 'SIGN_MESSAGE',
          data: { message, display }
        });

        if (response.success) {
          return response.data.signature;
        } else {
          throw new Error(response.error || 'Message signing failed');
        }
      } catch (error) {
        console.error('Phantom Wallet: Message signing error', error);
        throw error;
      }
    }

    /**
     * Event listener management
     */
    on(event, callback) {
      if (!this._events[event]) {
        this._events[event] = [];
      }
      this._events[event].push(callback);
    }

    off(event, callback) {
      if (this._events[event]) {
        this._events[event] = this._events[event].filter(cb => cb !== callback);
      }
    }

    /**
     * Emit events to listeners
     */
    _emit(event, data) {
      if (this._events[event]) {
        this._events[event].forEach(callback => {
          try {
            callback(data);
          } catch (error) {
            console.error('Phantom Wallet: Event callback error', error);
          }
        });
      }
    }

    /**
     * Send message to background script
     */
    async _sendMessage(message) {
      return new Promise((resolve) => {
        chrome.runtime.sendMessage(message, (response) => {
          if (chrome.runtime.lastError) {
            resolve({
              success: false,
              error: chrome.runtime.lastError.message
            });
          } else {
            resolve(response || { success: false, error: 'No response' });
          }
        });
      });
    }
  }

  /**
   * Inject the Phantom wallet provider into the page
   */
  function injectPhantomWallet() {
    // Create the provider instance
    const phantomProvider = new PhantomWalletProvider();

    // Inject into window.solana (standard Solana wallet interface)
    if (!window.solana) {
      window.solana = phantomProvider;
    }

    // Also inject as window.phantom for Phantom-specific detection
    if (!window.phantom) {
      window.phantom = {
        solana: phantomProvider
      };
    }

    // Dispatch wallet ready event
    window.dispatchEvent(new Event('phantom#initialized'));
    
    console.log('Phantom Wallet Provider injected successfully');
  }

  /**
   * Listen for messages from the background script
   */
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('Content script received message:', message);
    
    switch (message.type) {
      case 'WALLET_STATE_CHANGED':
        // Notify the page about wallet state changes
        if (window.solana) {
          if (message.data.isConnected) {
            window.solana._emit('connect', message.data.publicKey);
          } else {
            window.solana._emit('disconnect');
          }
        }
        break;
        
      case 'ACCOUNT_CHANGED':
        // Notify about account changes
        if (window.solana) {
          window.solana.publicKey = message.data.publicKey;
          window.solana._emit('accountChanged', message.data.publicKey);
        }
        break;
        
      default:
        console.log('Unknown message type in content script:', message.type);
    }
    
    sendResponse({ success: true });
  });

  /**
   * Detect if the page is trying to connect to a Solana wallet
   */
  function detectWalletRequests() {
    // Listen for wallet detection attempts
    const originalAddEventListener = window.addEventListener;
    window.addEventListener = function(type, listener, options) {
      if (type === 'phantom#initialized' || type === 'solana#initialized') {
        console.log('Page is listening for Phantom wallet');
      }
      return originalAddEventListener.call(this, type, listener, options);
    };
  }

  /**
   * Initialize the content script
   */
  function initialize() {
    // Inject the wallet provider
    injectPhantomWallet();
    
    // Set up wallet request detection
    detectWalletRequests();
    
    // Check if wallet is already connected
    chrome.runtime.sendMessage({ type: 'GET_WALLET_STATE' }, (response) => {
      if (response && response.success && response.data.isUnlocked) {
        console.log('Wallet is already unlocked');
        // Could auto-connect here if the site was previously connected
      }
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }

  // Handle page navigation (for SPAs)
  let currentUrl = location.href;
  new MutationObserver(() => {
    if (location.href !== currentUrl) {
      currentUrl = location.href;
      console.log('Page navigation detected:', currentUrl);
      // Re-inject if needed
    }
  }).observe(document, { subtree: true, childList: true });

} else {
  console.log('Phantom Wallet Content Script already injected');
}