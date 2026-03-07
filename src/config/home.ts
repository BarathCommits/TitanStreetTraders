/**
 * Home page config: ticker symbols and refresh interval.
 * Alpha Vantage free tier ~5 req/min; 70s interval keeps 4 symbols under limit.
 */
export const TICKER_ITEMS = ["SPY", "QQQ", "NVDA", "AAPL"]
export const LIVE_MARKET_SYMBOLS = ["SPY", "QQQ", "NVDA", "AAPL"]
export const TICKER_REFRESH_INTERVAL_MS = 70_000
