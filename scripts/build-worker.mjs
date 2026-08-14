import { mkdir, writeFile } from "node:fs/promises";

const outputDir = new URL("../dist/server/", import.meta.url);
const worker = `export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/market") {
      const symbols = new Set(["BTC", "ETH", "SOL", "BNB", "XRP"]);
      const intervals = new Set(["1m", "30m", "4h", "12h"]);
      const symbol = url.searchParams.get("symbol")?.replace("USDT", "") || "BTC";
      const interval = url.searchParams.get("interval") || "30m";
      const limit = Math.min(100, Math.max(24, Number(url.searchParams.get("limit")) || 48));
      if (!symbols.has(symbol) || !intervals.has(interval)) return Response.json({ error: "Unsupported market" }, { status: 400 });
      const headers = { "content-type": "application/json", "cache-control": "public, max-age=15" };
      for (const base of ["https://data-api.binance.vision", "https://api.binance.com"]) {
        try {
          const upstream = new URL("/api/v3/klines", base);
          upstream.searchParams.set("symbol", symbol + "USDT");
          upstream.searchParams.set("interval", interval);
          upstream.searchParams.set("limit", String(limit));
          const response = await fetch(upstream, { headers: { accept: "application/json" }, cf: { cacheTtl: 15, cacheEverything: true } });
          if (response.ok) return new Response(response.body, { headers });
        } catch {}
      }
      const coinIds = { BTC: "bitcoin", ETH: "ethereum", SOL: "solana", BNB: "binancecoin", XRP: "ripple" };
      const days = { "30m": 1, "4h": 7, "12h": 30 };
      const endpoint = interval === "1m" ? "market_chart" : "ohlc";
      const fallback = new URL("https://api.coingecko.com/api/v3/coins/" + coinIds[symbol] + "/" + endpoint);
      fallback.searchParams.set("vs_currency", "usd");
      fallback.searchParams.set("days", String(interval === "1m" ? 1 : days[interval]));
      try {
        const response = await fetch(fallback, { headers: { accept: "application/json" }, cf: { cacheTtl: 15, cacheEverything: true } });
        if (!response.ok) throw new Error("Fallback feed failed");
        const payload = await response.json();
        let rows = Array.isArray(payload) ? payload.map((item) => [...item, 0]) : [];
        if (payload?.prices) {
          const points = payload.prices.slice(-13);
          rows = points.slice(1).map((item, index) => {
            const previous = points[index][1];
            const price = item[1];
            const volume = payload.total_volumes?.at(-(points.length - index - 1))?.[1] || 0;
            return [item[0], previous, Math.max(previous, price), Math.min(previous, price), price, volume];
          });
        }
        if (!rows.length) throw new Error("No fallback candles");
        return Response.json(rows, { headers });
      } catch {
        return Response.json({ error: "Market feed unavailable" }, { status: 502 });
      }
    }
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("Cryptora assets are unavailable.", { status: 503 });
  },
};
`;

await mkdir(outputDir, { recursive: true });
await writeFile(new URL("index.js", outputDir), worker, "utf8");
