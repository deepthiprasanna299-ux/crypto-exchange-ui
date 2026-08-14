import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api/market': {
        target: 'https://api.coingecko.com',
        changeOrigin: true,
        rewrite: (path) => {
          const request = new URL(path, 'http://localhost')
          const interval = request.searchParams.get('interval') || '30m'
          const symbol = (request.searchParams.get('symbol') || 'BTCUSDT').replace('USDT', '')
          const ids = { BTC: 'bitcoin', ETH: 'ethereum', SOL: 'solana', BNB: 'binancecoin', XRP: 'ripple' }
          if (interval === '1m') return `/api/v3/coins/${ids[symbol] || 'bitcoin'}/market_chart?vs_currency=usd&days=1`
          const days = { '30m': 1, '4h': 7, '12h': 30 }
          return `/api/v3/coins/${ids[symbol] || 'bitcoin'}/ohlc?vs_currency=usd&days=${days[interval] || 1}`
        },
      },
    },
  },
})
