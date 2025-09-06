# Phantom Wallet Clone - Chrome Extension

A Chrome Extension that mimics the Phantom Wallet UI using React and TailwindCSS with dummy data (no blockchain connection).

## Features

- 🎨 **Phantom-like UI**: Dark theme with purple/black/gray styling
- 🔐 **Onboarding Screen**: Create/Import wallet buttons with dummy actions
- 💰 **Wallet Balance**: Display dummy SOL balance and wallet address
- 🪙 **Tokens Tab**: Show dummy tokens (SOL, USDC, BONK, RAY, SRM)
- 📊 **Transactions Tab**: Display dummy send/receive transaction history
- 📤 **Send Modal**: Complete send flow with form validation
- 📥 **Receive Modal**: QR code and address sharing functionality
- 🔧 **Extension Scripts**: Basic background.js and content.js boilerplate

## Tech Stack

- **React 18** - UI framework
- **TailwindCSS** - Styling and theming
- **Lucide React** - Icons
- **Chrome Extension Manifest V3** - Extension configuration

## Project Structure

```
phantom-wallet-clone/
├── public/
│   ├── manifest.json          # Chrome extension manifest
│   ├── popup.html            # Extension popup HTML
│   ├── icon16.svg            # Extension icons
│   ├── icon32.svg
│   ├── icon48.svg
│   └── icon128.svg
├── src/
│   ├── components/
│   │   ├── OnboardingScreen.js    # Initial wallet setup
│   │   ├── WalletScreen.js        # Main wallet interface
│   │   ├── BalanceTab.js          # Balance and portfolio view
│   │   ├── TokensTab.js           # Token list and management
│   │   ├── TransactionsTab.js     # Transaction history
│   │   ├── SendModal.js           # Send token modal
│   │   └── ReceiveModal.js        # Receive token modal
│   ├── data/
│   │   └── dummyData.js          # Mock wallet data
│   ├── App.js                    # Main app component
│   ├── index.js                  # React entry point
│   └── index.css                 # Global styles and Tailwind
├── background.js                 # Extension background script
├── content.js                   # Content script for web pages
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # Tailwind configuration
└── postcss.config.js            # PostCSS configuration
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Chrome browser

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the React application**
   ```bash
   npm run build
   ```
   This creates a `build/` folder with the compiled React app.

### Loading the Extension in Chrome

1. **Open Chrome Extensions page**
   - Go to `chrome://extensions/`
   - Or click the three dots menu → More tools → Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top right corner

3. **Load the Extension**
   - Click "Load unpacked" button
   - Select the entire project folder (the one containing `manifest.json`)
   - The extension should now appear in your extensions list

4. **Pin the Extension** (Optional)
   - Click the puzzle piece icon in Chrome's toolbar
   - Find "Phantom Wallet Clone" and click the pin icon

### Using the Extension

1. **Click the extension icon** in Chrome's toolbar
2. **Create or Import Wallet** (dummy actions)
3. **Explore the interface**:
   - View wallet balance and portfolio
   - Browse token holdings
   - Check transaction history
   - Try send/receive modals

## Development

### Available Scripts

- `npm start` - Start development server (for testing React components)
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Development Workflow

1. Make changes to the React components
2. Run `npm run build` to rebuild
3. Go to `chrome://extensions/`
4. Click the refresh icon on your extension
5. Test the changes

### Customization

#### Styling
- Modify `tailwind.config.js` for theme customization
- Update `src/index.css` for global styles
- Colors are defined in the Tailwind config with Phantom-like palette

#### Dummy Data
- Edit `src/data/dummyData.js` to modify:
  - Wallet information
  - Token holdings
  - Transaction history
  - Network settings

#### Components
- All UI components are in `src/components/`
- Each component is self-contained with proper styling
- Icons from Lucide React are used throughout

## Important Notes

⚠️ **This is a demo extension with dummy data only**
- No real blockchain connections are made
- No actual cryptocurrency transactions occur
- Private keys and seed phrases are not generated
- All data is simulated for UI demonstration

## Browser Compatibility

- ✅ Google Chrome (Manifest V3)
- ✅ Microsoft Edge (Chromium-based)
- ❌ Firefox (uses different extension format)
- ❌ Safari (uses different extension format)

## Troubleshooting

### Extension Won't Load
- Ensure `manifest.json` is in the root directory
- Check that all file paths in manifest are correct
- Verify the build folder exists (`npm run build`)

### React App Not Displaying
- Make sure you've run `npm run build`
- Check browser console for JavaScript errors
- Verify all dependencies are installed

### Icons Not Showing
- Ensure SVG icon files exist in `public/` folder
- Check file paths in `manifest.json`
- Try refreshing the extension

## Future Enhancements

To make this a real wallet, you would need to add:
- Actual Solana blockchain integration
- Real wallet generation and key management
- Transaction signing and broadcasting
- Security measures and encryption
- Network switching functionality
- NFT support
- DApp connection capabilities

## License

This project is for educational purposes only. Not affiliated with Phantom Wallet.

## Contributing

Feel free to submit issues and enhancement requests!"# phantom" 
