/**
 * Alpha Vantage API client for global quote data.
 * Rate limit: free tier ~5 req/min; REFRESH_INTERVAL_MS in page config keeps requests under limit.
 */

export interface TickerData {
  symbol: string
  price: string
  change: string
  changePercent: string
  positive: boolean
}

interface AlphaVantageGlobalQuoteResponse {
  "Global Quote"?: {
    "01. symbol"?: string
    "05. price"?: string
    "09. change"?: string
    "10. change percent"?: string
  }
  Information?: string
  Note?: string
  ErrorMessage?: string
}

async function fetchGlobalQuote(symbol: string, apiKey: string): Promise<TickerData | null> {
  const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`
  const response = await fetch(url, { cache: "no-store" })

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${symbol}`)
  }

  const data = (await response.json()) as AlphaVantageGlobalQuoteResponse

  if (data.Note || data.Information || data.ErrorMessage) {
    console.warn(
      `Alpha Vantage notice for ${symbol}:`,
      data.Note || data.Information || data.ErrorMessage
    )
    return null
  }

  const quote = data["Global Quote"]
  if (!quote) return null

  const rawPrice = quote["05. price"]
  const rawChange = quote["09. change"]
  const rawChangePercent = quote["10. change percent"]

  if (!rawPrice || !rawChange || !rawChangePercent) return null

  const price = Number(rawPrice)
  const change = Number(rawChange)
  const positive = change >= 0

  if (!Number.isFinite(price) || !Number.isFinite(change)) return null

  return {
    symbol,
    price: price.toFixed(2),
    change: `${positive ? "+" : ""}${change.toFixed(2)}`,
    changePercent: rawChangePercent,
    positive,
  }
}

/** Deterministic placeholder data when API is unavailable (no key or failure). */
export function getPlaceholderTickerData(symbols: string[]): TickerData[] {
  const seed = (s: string) => s.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0)
  return symbols.map((symbol) => {
    const s = seed(symbol)
    const price = (100 + (s % 400)).toFixed(2)
    const changePct = ((s % 10) - 5) * 0.5
    const positive = changePct >= 0
    return {
      symbol,
      price,
      change: `${positive ? "+" : ""}${changePct.toFixed(2)}`,
      changePercent: `${positive ? "+" : ""}${changePct.toFixed(2)}%`,
      positive,
    }
  })
}

/**
 * Fetches ticker data for the given symbols. Uses API only when NEXT_PUBLIC_ALPHA_VANTAGE_API_KEY is set.
 * Otherwise returns deterministic placeholder data (no "demo" key in client).
 */
export async function fetchBulkTickerData(symbols: string[]): Promise<TickerData[]> {
  const apiKey =
    typeof process !== "undefined" && process.env?.NEXT_PUBLIC_ALPHA_VANTAGE_API_KEY?.trim()
      ? process.env.NEXT_PUBLIC_ALPHA_VANTAGE_API_KEY
      : null

  if (!apiKey) {
    return getPlaceholderTickerData(symbols)
  }

  try {
    const quotes = await Promise.all(
      symbols.map((symbol) => fetchGlobalQuote(symbol, apiKey))
    )
    const validQuotes = quotes.filter((q): q is TickerData => q !== null)
    if (validQuotes.length > 0) return validQuotes
  } catch (error) {
    console.error("Error fetching ticker data:", error)
  }

  return getPlaceholderTickerData(symbols)
}
