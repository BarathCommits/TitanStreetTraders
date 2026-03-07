import {
  getPlaceholderTickerData,
  fetchBulkTickerData,
  type TickerData,
} from "../alphavantage"

describe("getPlaceholderTickerData", () => {
  it("returns one entry per symbol", () => {
    const result = getPlaceholderTickerData(["SPY", "QQQ"])
    expect(result).toHaveLength(2)
    expect(result[0].symbol).toBe("SPY")
    expect(result[1].symbol).toBe("QQQ")
  })

  it("returns deterministic data for the same symbol", () => {
    const a = getPlaceholderTickerData(["AAPL"])
    const b = getPlaceholderTickerData(["AAPL"])
    expect(a[0].price).toBe(b[0].price)
    expect(a[0].changePercent).toBe(b[0].changePercent)
  })

  it("returns valid TickerData shape", () => {
    const result = getPlaceholderTickerData(["NVDA"])[0]
    expect(result).toMatchObject({
      symbol: "NVDA",
      price: expect.any(String),
      change: expect.any(String),
      changePercent: expect.any(String),
      positive: expect.any(Boolean),
    })
    expect(Number(result.price)).not.toBeNaN()
  })
})

describe("fetchBulkTickerData", () => {
  const origEnv = process.env

  afterEach(() => {
    process.env = { ...origEnv }
  })

  it("returns placeholder data when API key is not set", async () => {
    delete process.env.NEXT_PUBLIC_ALPHA_VANTAGE_API_KEY
    const result = await fetchBulkTickerData(["SPY", "QQQ"])
    expect(result).toHaveLength(2)
    expect(result[0].symbol).toBe("SPY")
    expect(result[1].symbol).toBe("QQQ")
  })

  it("returns placeholder data when API key is empty string", async () => {
    process.env.NEXT_PUBLIC_ALPHA_VANTAGE_API_KEY = "   "
    const result = await fetchBulkTickerData(["SPY"])
    expect(result).toHaveLength(1)
    expect(result[0].symbol).toBe("SPY")
  })
})
