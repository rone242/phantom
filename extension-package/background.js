/**
 * Background script for Phantom Wallet Chrome Extension
 * Handles extension lifecycle events and background tasks
 * This is a basic boilerplate for Manifest V3
 */

// Extension installation handler
chrome.runtime.onInstalled.addListener((details) => {
  console.log('Phantom Wallet Extension installed:', details.reason);
  
  if (details.reason === 'install') {
    // First time installation
    console.log('First time installation');
    
    // Set default settings
    chrome.storage.local.set({
      isFirstTime: true,
      settings: {
        autoLock: false,
        showTestNetworks: false,
        currency: 'USD',
        language: 'en'
      }
    });
  } else if (details.reason === 'update') {
    // Extension update
    console.log('Extension updated from version:', details.previousVersion);
  }
});

// Extension startup handler
chrome.runtime.onStartup.addListener(() => {
  console.log('Phantom Wallet Extension started');
});

// Message handler for communication between content scripts and popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Background received message:', message);
  
  switch (message.type) {
    case 'GET_WALLET_STATE':
      // Get wallet state from storage
      chrome.storage.local.get(['walletData', 'isUnlocked'], (result) => {
        sendResponse({
          success: true,
          data: {
            walletData: result.walletData || null,
            isUnlocked: result.isUnlocked || false
          }
        });
      });
      return true; // Keep message channel open for async response
      
    case 'SET_WALLET_STATE':
      // Save wallet state to storage
      chrome.storage.local.set({
        walletData: message.data.walletData,
        isUnlocked: message.data.isUnlocked
      }, () => {
        sendResponse({ success: true });
      });
      return true;
      
    case 'LOCK_WALLET':
      // Lock the wallet
      chrome.storage.local.set({ isUnlocked: false }, () => {
        sendResponse({ success: true });
      });
      return true;
      
    case 'UNLOCK_WALLET':
      // Unlock the wallet (in real app, would verify password)
      chrome.storage.local.set({ isUnlocked: true }, () => {
        sendResponse({ success: true });
      });
      return true;
      
    case 'GET_SETTINGS':
      // Get extension settings
      chrome.storage.local.get(['settings'], (result) => {
        sendResponse({
          success: true,
          data: result.settings || {}
        });
      });
      return true;
      
    case 'SET_SETTINGS':
      // Save extension settings
      chrome.storage.local.set({ settings: message.data }, () => {
        sendResponse({ success: true });
      });
      return true;
      
    case 'CLEAR_WALLET_DATA':
      // Clear all wallet data (reset)
      chrome.storage.local.clear(() => {
        sendResponse({ success: true });
      });
      return true;
      
    default:
      console.log('Unknown message type:', message.type);
      sendResponse({ success: false, error: 'Unknown message type' });
  }
});

// Handle extension icon click (optional)
chrome.action.onClicked.addListener((tab) => {
  console.log('Extension icon clicked on tab:', tab.id);
  // The popup will open automatically due to manifest configuration
});

console.log('Phantom Wallet Background Script Loaded');

// Keep service worker alive with error handling
try {
  const keepAlive = () => {
    if (chrome.runtime && chrome.runtime.getPlatformInfo) {
      setInterval(() => {
        chrome.runtime.getPlatformInfo(() => {
          // Keep alive ping
        });
      }, 20000);
    }
  };
  keepAlive();
} catch (error) {
  console.log('Keep alive setup failed:', error);
}