// Dummy data for Phantom Wallet Clone

// Wallet information
export const walletData = {
  address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
  balance: {
    sol: 12.5847,
    usd: 2156.78
  },
  isConnected: true,
  network: 'mainnet-beta'
};

// Token list with dummy data
export const tokensData = [
  {
    id: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    balance: 12.5847,
    usdValue: 2156.78,
    price: 171.42,
    change24h: 5.23,
    icon: '🟣',
    mint: 'So11111111111111111111111111111111111111112'
  },
  {
    id: 'usd-coin',
    symbol: 'USDC',
    name: 'USD Coin',
    balance: 1250.00,
    usdValue: 1250.00,
    price: 1.00,
    change24h: 0.01,
    icon: '🔵',
    mint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'
  },
  {
    id: 'bonk',
    symbol: 'BONK',
    name: 'Bonk',
    balance: 1500000,
    usdValue: 45.67,
    price: 0.00003045,
    change24h: -12.34,
    icon: '🐕',
    mint: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263'
  },
  {
    id: 'raydium',
    symbol: 'RAY',
    name: 'Raydium',
    balance: 25.75,
    usdValue: 89.12,
    price: 3.46,
    change24h: 8.91,
    icon: '⚡',
    mint: '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R'
  },
  {
    id: 'serum',
    symbol: 'SRM',
    name: 'Serum',
    balance: 150.25,
    usdValue: 67.89,
    price: 0.452,
    change24h: -3.21,
    icon: '🌊',
    mint: 'SRMuApVNdxXokk5GT7XD5cUUgXMBCoAz2LHeuAoKWRt'
  }
];

// Transaction history with dummy data
export const transactionsData = [
  {
    id: 'tx1',
    type: 'receive',
    amount: 2.5,
    token: 'SOL',
    usdValue: 428.55,
    from: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
    to: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    signature: '5VfYmGBjvxKjKjFxrNrYjVAdD9memE5BLbCuj9bEjCyT',
    status: 'confirmed',
    fee: 0.000005
  },
  {
    id: 'tx2',
    type: 'send',
    amount: 500,
    token: 'USDC',
    usdValue: 500.00,
    from: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    to: '4VmAhQJWmCjQiTiTnm2R8uaLBMhq8cMnwjGGWe5W5Y5Z',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    signature: '3NZ9JH9oGWespKhzidoiSBU-VvEWT9x2nLuAVyieH61D',
    status: 'confirmed',
    fee: 0.000005
  },
  {
    id: 'tx3',
    type: 'receive',
    amount: 1000000,
    token: 'BONK',
    usdValue: 30.45,
    from: '8YHFfWxeRp1J4Xm2N9qL5K3VbCdE7FgHiJkLmNoPqRsT',
    to: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    signature: '2WX8KH7nFVdspKhzidoiSBU-VvEWT9x2nLuAVyieH61D',
    status: 'confirmed',
    fee: 0.000005
  },
  {
    id: 'tx4',
    type: 'send',
    amount: 5.25,
    token: 'SOL',
    usdValue: 900.15,
    from: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    to: '6YgFfWxeRp1J4Xm2N9qL5K3VbCdE7FgHiJkLmNoPqRsT',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    signature: '4XY9JH8oGWespKhzidoiSBU-VvEWT9x2nLuAVyieH61D',
    status: 'confirmed',
    fee: 0.000005
  },
  {
    id: 'tx5',
    type: 'receive',
    amount: 15.75,
    token: 'RAY',
    usdValue: 54.51,
    from: '5ZhEeWxeRp1J4Xm2N9qL5K3VbCdE7FgHiJkLmNoPqRsT',
    to: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
    signature: '5YZ0KI9pHXftqLizjepjTCV-WwFXU0y3oMvBWzjfI72E',
    status: 'confirmed',
    fee: 0.000005
  }
];

// Network configuration
export const networkConfig = {
  mainnet: {
    name: 'Mainnet Beta',
    url: 'https://api.mainnet-beta.solana.com',
    chainId: 101
  },
  devnet: {
    name: 'Devnet',
    url: 'https://api.devnet.solana.com',
    chainId: 103
  },
  testnet: {
    name: 'Testnet',
    url: 'https://api.testnet.solana.com',
    chainId: 102
  }
};

// App settings
export const appSettings = {
  currency: 'USD',
  language: 'en',
  theme: 'dark',
  autoLock: 15, // minutes
  showTestNetworks: false
};