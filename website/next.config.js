const path = require('path')

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Local fake data: NEXT_PUBLIC_MOCK_DB=1 swaps firebase/database for ./mock
  // (see mock/firebase-database.js). Without it the app uses Firebase as before.
  webpack(config) {
    const mock = process.env.NEXT_PUBLIC_MOCK_DB === '1'
    if (mock) {
      config.resolve.alias['firebase/database'] = path.resolve(
        __dirname,
        'mock/firebase-database.js'
      )
    }
    // The alias is not part of webpack's cache key, so a .next built without the
    // flag was being reused with it: the bundle still held the real Realtime
    // Database SDK and the app connected to Firebase. Keying the cache on the
    // flag makes the two builds separate.
    if (config.cache && typeof config.cache === 'object') {
      config.cache.version = `${config.cache.version || ''}|mock-db:${mock ? 1 : 0}`
    }
    return config
  },
}

module.exports = nextConfig
