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
        autoLock: true,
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

// Alarm handler for auto-lock functionality
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'autoLock') {
    console.log('Auto-lock triggered');
    
    // Lock the wallet automatically
    chrome.storage.local.set({ isUnlocked: false }, () => {
      console.log('Wallet auto-locked');
    });
  }
});

// Set up auto-lock timer when wallet is unlocked
function setupAutoLock() {
  chrome.storage.local.get(['settings'], (result) => {
    const settings = result.settings || {};
    
    if (settings.autoLock) {
      // Clear existing alarm
      chrome.alarms.clear('autoLock');
      
      // Set new alarm for 5 minutes (in real app, this would be configurable)
      chrome.alarms.create('autoLock', {
        delayInMinutes: 5
      });
    }
  });
}

// Listen for storage changes to detect wallet unlock
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local' && changes.isUnlocked) {
    if (changes.isUnlocked.newValue === true) {
      console.log('Wallet unlocked, setting up auto-lock');
      setupAutoLock();
    } else {
      console.log('Wallet locked, clearing auto-lock');
      chrome.alarms.clear('autoLock');
    }
  }
});

// Handle tab updates (for content script injection if needed)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    // Only inject content script on web pages (not extension pages)
    if (tab.url.startsWith('http://') || tab.url.startsWith('https://')) {
      console.log('Tab updated:', tab.url);
      // Content script injection is handled by manifest.json
    }
  }
});

// Error handler
chrome.runtime.onSuspend.addListener(() => {
  console.log('Phantom Wallet Extension suspended');
});

// Keep service worker alive (Manifest V3 best practice)
let keepAlive = () => setInterval(chrome.runtime.getPlatformInfo, 20e3);
chrome.runtime.onStartup.addListener(keepAlive);
keepalive();

console.log('Phantom Wallet Background Script Loaded');