import { useCallback, useEffect, useRef, useState } from "react";
import {
  FaArrowDown,
  FaArrowRight,
  FaArrowUp,
  FaBars,
  FaBell,
  FaBitcoin,
  FaBolt,
  FaChevronDown,
  FaCoins,
  FaEthereum,
  FaLock,
  FaSearch,
  FaShieldAlt,
  FaTimes,
  FaUser,
} from "react-icons/fa";
import { SiBinance, SiSolana, SiXrp } from "react-icons/si";
import "./App.css";

const coins = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    price: 67250.44,
    change: 2.34,
    cap: "$1.31T",
    volume: "$28.4B",
    allocation: 48,
    amount: "1.82 BTC",
    value: "$122,400",
    icon: FaBitcoin,
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "ETH",
    price: 3520.18,
    change: 1.42,
    cap: "$421.8B",
    volume: "$12.6B",
    allocation: 27,
    amount: "12.5 ETH",
    value: "$44,000",
    icon: FaEthereum,
  },
  {
    id: "solana",
    name: "Solana",
    symbol: "SOL",
    price: 152.67,
    change: -0.68,
    cap: "$67.4B",
    volume: "$3.8B",
    allocation: 17,
    amount: "240 SOL",
    value: "$36,640",
    icon: SiSolana,
  },
  {
    id: "binance",
    name: "BNB",
    symbol: "BNB",
    price: 596.21,
    change: 1.08,
    cap: "$89.5B",
    volume: "$1.9B",
    allocation: 5,
    amount: "4.6 BNB",
    value: "$2,741",
    icon: SiBinance,
  },
  {
    id: "xrp",
    name: "XRP",
    symbol: "XRP",
    price: 0.62,
    change: -1.33,
    cap: "$34.2B",
    volume: "$1.1B",
    allocation: 3,
    amount: "3,250 XRP",
    value: "$2,015",
    icon: SiXrp,
  },
];

const marketIntervals = {
  "1H": { interval: "1m", limit: 60, days: 1 },
  "1D": { interval: "30m", limit: 48, days: 1 },
  "1W": { interval: "4h", limit: 42, days: 7 },
  "1M": { interval: "12h", limit: 60, days: 30 },
};

const coinGeckoIds = {
  BTC: "bitcoin",
  ETH: "ethereum",
  SOL: "solana",
  BNB: "binancecoin",
  XRP: "ripple",
};

const initialNotifications = [
  { id: 1, title: "Bitcoin moved above $67K", time: "4 min ago", read: false },
  {
    id: 2,
    title: "ETH staking reward received",
    time: "1 hr ago",
    read: false,
  },
  {
    id: 3,
    title: "Your weekly portfolio report is ready",
    time: "Yesterday",
    read: false,
  },
];

const transactions = [
  {
    id: "TRX-48291",
    asset: "BTC",
    type: "Buy",
    amount: "0.42 BTC",
    value: "$28,200",
    status: "Completed",
  },
  {
    id: "TRX-48270",
    asset: "ETH",
    type: "Sell",
    amount: "2.8 ETH",
    value: "$9,860",
    status: "Pending",
  },
  {
    id: "TRX-48196",
    asset: "SOL",
    type: "Buy",
    amount: "16 SOL",
    value: "$2,440",
    status: "Completed",
  },
];

const mainPages = ["Home", "Markets", "Trade", "Portfolio", "Earn"];
const utilityPages = [
  "Profile",
  "Settings",
  "Security",
  "About",
  "Fees",
  "Help",
];

function routeFromHash() {
  const slug = window.location.hash.replace("#", "").toLowerCase();
  return (
    [...mainPages, ...utilityPages].find(
      (page) => page.toLowerCase() === slug,
    ) || "Home"
  );
}

function CoinIcon({ coin, small = false }) {
  const Icon = coin.icon;
  return (
    <span
      className={`coin-icon ${small ? "coin-icon--small" : ""}`}
      aria-hidden="true"
    >
      <Icon />
    </span>
  );
}

function Change({ value }) {
  const up = value >= 0;
  return (
    <span className={`change ${up ? "change--up" : "change--down"}`}>
      {up ? <FaArrowUp /> : <FaArrowDown />}
      {Math.abs(value).toFixed(2)}%
    </span>
  );
}

function App() {
  const [page, setPage] = useState(routeFromHash);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [selectedCoin, setSelectedCoin] = useState(coins[0]);
  const headerRef = useRef(null);

  useEffect(() => {
    const onHashChange = () => setPage(routeFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const closeMenus = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setProfileOpen(false);
        setNotificationsOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeMenus);
    return () => document.removeEventListener("pointerdown", closeMenus);
  }, []);

  const navigate = (target) => {
    window.location.hash = target.toLowerCase();
    setPage(target);
    setMobileMenu(false);
    setProfileOpen(false);
    setNotificationsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const unreadCount = notifications.filter((item) => !item.read).length;
  const markNotification = (id) => {
    setNotifications((items) =>
      items.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  };

  return (
    <div className="app-shell">
      <header className="site-header" ref={headerRef}>
        <a
          className="brand"
          href="#home"
          onClick={() => navigate("Home")}
          aria-label="Cryptora home"
        >
          <span className="brand-mark">
            <FaBitcoin />
          </span>
          <span>
            <small>Exchange</small>
            <strong>Cryptora</strong>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {mainPages.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={page === item ? "active" : ""}
              onClick={() => navigate(item)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="menu-wrap">
            <button
              className="icon-button"
              onClick={() => {
                setNotificationsOpen((open) => !open);
                setProfileOpen(false);
              }}
              aria-label={`Notifications, ${unreadCount} unread`}
              aria-expanded={notificationsOpen}
            >
              <FaBell />
              {unreadCount > 0 && (
                <span className="notification-count">{unreadCount}</span>
              )}
            </button>
            {notificationsOpen && (
              <div className="popover notifications-panel">
                <div className="popover-heading">
                  <div>
                    <span className="eyebrow">Updates</span>
                    <h3>Notifications</h3>
                  </div>
                  <button
                    onClick={() =>
                      setNotifications((items) =>
                        items.map((item) => ({ ...item, read: true })),
                      )
                    }
                  >
                    Mark all read
                  </button>
                </div>
                <div className="notification-list">
                  {notifications.map((item) => (
                    <button
                      key={item.id}
                      className={item.read ? "read" : ""}
                      onClick={() => markNotification(item.id)}
                    >
                      <span className="notice-dot" />
                      <span>
                        <strong>{item.title}</strong>
                        <small>{item.time}</small>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="menu-wrap profile-wrap">
            <button
              className="profile-button"
              onClick={() => {
                setProfileOpen((open) => !open);
                setNotificationsOpen(false);
              }}
              aria-expanded={profileOpen}
            >
              <span className="avatar">
                <FaUser />
              </span>
              <span className="profile-copy">
                <strong>User</strong>
                <small>Verified</small>
              </span>
              <FaChevronDown className={profileOpen ? "rotate" : ""} />
            </button>
            {profileOpen && (
              <div className="popover profile-panel">
                {["Profile", "Settings", "Security"].map((item) => (
                  <button key={item} onClick={() => navigate(item)}>
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu((open) => !open)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenu}
          >
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {mobileMenu && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {mainPages.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={page === item ? "active" : ""}
                onClick={() => navigate(item)}
              >
                {item}
                <FaArrowRight />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {page === "Home" && (
          <HomePage
            navigate={navigate}
            selectedCoin={selectedCoin}
            setSelectedCoin={setSelectedCoin}
          />
        )}
        {page === "Markets" && (
          <MarketsPage
            selectedCoin={selectedCoin}
            setSelectedCoin={setSelectedCoin}
            navigate={navigate}
          />
        )}
        {page === "Trade" && (
          <TradePage coin={selectedCoin} setCoin={setSelectedCoin} />
        )}
        {page === "Portfolio" && <PortfolioPage navigate={navigate} />}
        {page === "Earn" && <EarnPage />}
        {utilityPages.includes(page) && (
          <UtilityPage page={page} navigate={navigate} />
        )}
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}

function HomePage({ navigate, selectedCoin, setSelectedCoin }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow eyebrow--light">
            <FaBolt /> Built for decisive investors
          </span>
          <h1>A clearer way to own your next move.</h1>
          <p>
            Track the market, grow your portfolio, and trade the assets you
            believe in—all from one calm, secure exchange.
          </p>
          <div className="hero-actions">
            <button
              className="button button--light"
              onClick={() => navigate("Markets")}
            >
              Explore markets <FaArrowRight />
            </button>
            <button
              className="button button--ghost"
              onClick={() => navigate("Portfolio")}
            >
              View portfolio
            </button>
          </div>
          <div className="trust-row">
            <span>
              <FaShieldAlt /> Protected assets
            </span>
            <span>
              <FaBolt /> Fast execution
            </span>
            <span>
              <FaCoins /> 150+ markets
            </span>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card__top">
            <span>Portfolio value</span>
            <span className="live-pill">Live</span>
          </div>
          <strong>$248,940.20</strong>
          <Change value={8.42} />
          <div
            className="allocation-chart"
            aria-label="Portfolio allocation chart"
          >
            {coins.slice(0, 4).map((coin) => (
              <span key={coin.id} style={{ width: `${coin.allocation}%` }} />
            ))}
          </div>
          <div className="hero-assets">
            {coins.slice(0, 3).map((coin) => (
              <div key={coin.id}>
                <CoinIcon coin={coin} small />
                <span>
                  <strong>{coin.symbol}</strong>
                  <small>{coin.allocation}% allocation</small>
                </span>
                <b>{coin.value}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block" id="top-assets">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Market pulse</span>
            <h2>Top cryptocurrencies</h2>
            <p>The market leaders, at a glance.</p>
          </div>
          <button className="text-button" onClick={() => navigate("Markets")}>
            View all markets <FaArrowRight />
          </button>
        </div>
        <div className="coin-grid">
          {coins.slice(0, 4).map((coin) => (
            <CoinCard
              key={coin.id}
              coin={coin}
              selected={selectedCoin.id === coin.id}
              onClick={() => setSelectedCoin(coin)}
            />
          ))}
        </div>
      </section>

      <section className="section-block portfolio-preview">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Your holdings</span>
            <h2>Portfolio</h2>
            <p>Balanced exposure, one simple view.</p>
          </div>
          <button className="text-button" onClick={() => navigate("Portfolio")}>
            Manage portfolio <FaArrowRight />
          </button>
        </div>
        <div className="portfolio-summary">
          <div className="balance-card">
            <span>Total balance</span>
            <strong>$248,940.20</strong>
            <Change value={8.42} />
            <small>+$19,332.84 this month</small>
          </div>
          <div className="holdings-list">
            {coins.slice(0, 3).map((coin) => (
              <div key={coin.id}>
                <CoinIcon coin={coin} small />
                <span>
                  <strong>{coin.name}</strong>
                  <small>{coin.amount}</small>
                </span>
                <b>{coin.value}</b>
                <Change value={coin.change} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CoinCard({ coin, selected, onClick }) {
  return (
    <button
      className={`coin-card ${selected ? "selected" : ""}`}
      onClick={onClick}
    >
      <div>
        <CoinIcon coin={coin} />
        <Change value={coin.change} />
      </div>
      <span>
        {coin.name}
        <small>{coin.symbol}</small>
      </span>
      <strong>
        ${coin.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
      </strong>
      <small>Market cap {coin.cap}</small>
    </button>
  );
}

function PageIntro({ eyebrow, title, description }) {
  return (
    <section className="page-intro">
      <span className="eyebrow eyebrow--light">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

function MarketsPage({ selectedCoin, setSelectedCoin, navigate }) {
  const [query, setQuery] = useState("");
  const filtered = coins.filter((coin) =>
    `${coin.name} ${coin.symbol}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageIntro
        eyebrow="Explore assets"
        title="Markets, without the noise."
        description="Compare leading assets, review price movement, and move into a trade when the moment feels right."
      />
      <section className="section-block">
        <div className="market-toolbar">
          <div className="search-box">
            <FaSearch />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name or symbol"
              aria-label="Search markets"
            />
          </div>
          <span>{filtered.length} assets</span>
        </div>
        <div
          className="market-table"
          role="table"
          aria-label="Cryptocurrency markets"
        >
          <div className="market-row market-head" role="row">
            <span>Asset</span>
            <span>Price</span>
            <span>24h change</span>
            <span>Market cap</span>
            <span>Volume</span>
            <span />
          </div>
          {filtered.map((coin) => (
            <div
              className={`market-row ${selectedCoin.id === coin.id ? "selected" : ""}`}
              role="row"
              key={coin.id}
              onClick={() => setSelectedCoin(coin)}
            >
              <span className="asset-cell">
                <CoinIcon coin={coin} small />
                <span>
                  <strong>{coin.name}</strong>
                  <small>{coin.symbol}</small>
                </span>
              </span>
              <strong>${coin.price.toLocaleString()}</strong>
              <Change value={coin.change} />
              <span>{coin.cap}</span>
              <span>{coin.volume}</span>
              <button
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedCoin(coin);
                  navigate("Trade");
                }}
              >
                Trade
              </button>
            </div>
          ))}
          {!filtered.length && (
            <div className="empty-state">No assets match “{query}”.</div>
          )}
        </div>
      </section>
    </>
  );
}

function formatMarketPrice(value) {
  if (!Number.isFinite(value)) return "—";
  const digits = value < 1 ? 4 : value < 100 ? 2 : 0;
  return value.toLocaleString(undefined, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function CandlestickChart({ symbol, period, onMarketData }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [candles, setCandles] = useState([]);
  const [hovered, setHovered] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const config = marketIntervals[period];
    const query = `symbol=${symbol}USDT&interval=${config.interval}&limit=${config.limit}`;
    const loadCandles = async () => {
      setLoading(true);
      setError("");
      setHovered(null);
      try {
        const coinId = coinGeckoIds[symbol] || "bitcoin";
        const endpoint =
          period === "1H"
            ? "market_chart?vs_currency=usd&days=1"
            : `ohlc?vs_currency=usd&days=${config.days}`;
        const sources = [
          `/api/market?${query}`,
          `https://api.coingecko.com/api/v3/coins/${coinId}/${endpoint}`,
        ];
        let response = null;
        for (const source of sources) {
          try {
            const candidate = await fetch(source, {
              signal: controller.signal,
            });
            if (candidate.ok) {
              response = candidate;
              break;
            }
          } catch (sourceError) {
            if (sourceError.name === "AbortError") throw sourceError;
          }
        }
        if (!response) throw new Error("Market feed unavailable");
        const payload = await response.json();
        let rows = Array.isArray(payload)
          ? payload.map((item) => (item.length === 5 ? [...item, 0] : item))
          : null;
        if (payload?.prices) {
          const points = payload.prices.slice(-13);
          rows = points.slice(1).map((item, index) => {
            const previous = points[index][1];
            const price = item[1];
            const volume =
              payload.total_volumes?.at(-(points.length - index - 1))?.[1] || 0;
            return [
              item[0],
              previous,
              Math.max(previous, price),
              Math.min(previous, price),
              price,
              volume,
            ];
          });
        }
        if (!Array.isArray(rows) || !rows.length)
          throw new Error("No market candles returned");
        const parsed = rows.map((row) => ({
          time: Number(row[0]),
          open: Number(row[1]),
          high: Number(row[2]),
          low: Number(row[3]),
          close: Number(row[4]),
          volume: Number(row[5]),
        }));
        setCandles(parsed);
        const latest = parsed.at(-1);
        onMarketData({
          price: latest.close,
          high: Math.max(...parsed.map((item) => item.high)),
          low: Math.min(...parsed.map((item) => item.low)),
          volume: parsed.reduce((sum, item) => sum + item.volume, 0),
        });
      } catch (requestError) {
        if (requestError.name !== "AbortError")
          setError("Live chart data could not be loaded.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    loadCandles();
    return () => controller.abort();
  }, [symbol, period, reloadKey, onMarketData]);

  useEffect(() => {
    if (!candles.length) return undefined;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const context = canvas.getContext("2d");
    const draw = () => {
      const width = wrap.clientWidth;
      const height = wrap.clientHeight;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);

      const margin = { top: 18, right: 66, bottom: 34, left: 8 };
      const volumeHeight = 42;
      const plotBottom = height - margin.bottom - volumeHeight - 14;
      const plotWidth = width - margin.left - margin.right;
      const plotHeight = plotBottom - margin.top;
      const min = Math.min(...candles.map((item) => item.low));
      const max = Math.max(...candles.map((item) => item.high));
      const padding = Math.max((max - min) * 0.08, max * 0.0005);
      const low = min - padding;
      const high = max + padding;
      const maxVolume = Math.max(...candles.map((item) => item.volume));
      const xStep = plotWidth / candles.length;
      const candleWidth = Math.max(3, Math.min(9, xStep * 0.58));
      const y = (price) =>
        margin.top + ((high - price) / (high - low)) * plotHeight;

      context.font = "10px Manrope, sans-serif";
      context.textBaseline = "middle";
      for (let index = 0; index <= 4; index += 1) {
        const lineY = margin.top + (plotHeight / 4) * index;
        context.strokeStyle = "rgba(17,24,68,.10)";
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(margin.left, lineY);
        context.lineTo(width - margin.right, lineY);
        context.stroke();
        context.fillStyle = "#7288ae";
        context.fillText(
          formatMarketPrice(high - ((high - low) / 4) * index),
          width - margin.right + 9,
          lineY,
        );
      }

      candles.forEach((item, index) => {
        const x = margin.left + xStep * index + xStep / 2;
        const rising = item.close >= item.open;
        const color = rising ? "#4b5694" : "#7288ae";
        context.strokeStyle = color;
        context.fillStyle = color;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(x, y(item.high));
        context.lineTo(x, y(item.low));
        context.stroke();
        const bodyTop = Math.min(y(item.open), y(item.close));
        const bodyHeight = Math.max(2, Math.abs(y(item.close) - y(item.open)));
        context.fillRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
        const volumeTop =
          height - margin.bottom - (item.volume / maxVolume) * volumeHeight;
        context.globalAlpha = 0.28;
        context.fillRect(
          x - candleWidth / 2,
          volumeTop,
          candleWidth,
          height - margin.bottom - volumeTop,
        );
        context.globalAlpha = 1;
      });

      const labelIndexes = [
        0,
        Math.floor((candles.length - 1) / 2),
        candles.length - 1,
      ];
      labelIndexes.forEach((index) => {
        const x = margin.left + xStep * index + xStep / 2;
        const date = new Date(candles[index].time);
        const label =
          period === "1H" || period === "1D"
            ? date.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : date.toLocaleDateString([], { month: "short", day: "numeric" });
        context.fillStyle = "#7288ae";
        context.textAlign =
          index === 0
            ? "left"
            : index === candles.length - 1
              ? "right"
              : "center";
        context.fillText(label, x, height - 12);
      });
      context.textAlign = "left";

      if (hovered !== null && candles[hovered]) {
        const item = candles[hovered];
        const x = margin.left + xStep * hovered + xStep / 2;
        context.setLineDash([4, 4]);
        context.strokeStyle = "rgba(17,24,68,.42)";
        context.beginPath();
        context.moveTo(x, margin.top);
        context.lineTo(x, height - margin.bottom);
        context.stroke();
        context.setLineDash([]);
        context.fillStyle = "#111844";
        const labelY = Math.max(
          margin.top + 10,
          Math.min(plotBottom - 10, y(item.close)),
        );
        context.fillRect(width - margin.right, labelY - 10, margin.right, 20);
        context.fillStyle = "#eae0cf";
        context.fillText(
          formatMarketPrice(item.close),
          width - margin.right + 7,
          labelY,
        );
      }
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [candles, hovered, period]);

  const active = hovered === null ? candles.at(-1) : candles[hovered];
  return (
    <div
      className="chart-wrap"
      ref={wrapRef}
      onPointerMove={(event) => {
        if (!candles.length) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const usable = rect.width - 74;
        const index = Math.floor(
          ((event.clientX - rect.left - 8) / usable) * candles.length,
        );
        setHovered(Math.max(0, Math.min(candles.length - 1, index)));
      }}
      onPointerLeave={() => setHovered(null)}
    >
      {active && (
        <div className="ohlc-strip">
          <span>
            O <b>{formatMarketPrice(active.open)}</b>
          </span>
          <span>
            H <b>{formatMarketPrice(active.high)}</b>
          </span>
          <span>
            L <b>{formatMarketPrice(active.low)}</b>
          </span>
          <span>
            C <b>{formatMarketPrice(active.close)}</b>
          </span>
        </div>
      )}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`${symbol} USDT live candlestick chart for ${period}`}
      />
      {loading && (
        <div className="chart-state">
          <span className="chart-loader" />
          Loading market candles…
        </div>
      )}
      {error && (
        <div className="chart-state">
          <span>{error}</span>
          <button onClick={() => setReloadKey((key) => key + 1)}>Retry</button>
        </div>
      )}
      {!loading && !error && (
        <span className="data-source">Live market data</span>
      )}
    </div>
  );
}

function TradePage({ coin, setCoin }) {
  const [period, setPeriod] = useState("1D");
  const [side, setSide] = useState("Buy");
  const [amount, setAmount] = useState("0.25");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [marketData, setMarketData] = useState({
    price: coin.price,
    high: coin.price * 1.026,
    low: coin.price * 0.978,
    volume: 0,
  });
  const updateMarketData = useCallback((data) => setMarketData(data), []);
  const selectTradingCoin = (nextCoin) => {
    setCoin(nextCoin);
    setMarketData({
      price: nextCoin.price,
      high: nextCoin.price * 1.026,
      low: nextCoin.price * 0.978,
      volume: 0,
    });
  };
  const total = ((Number(amount) || 0) * marketData.price).toLocaleString(
    undefined,
    { maximumFractionDigits: 2 },
  );
  return (
    <>
      <PageIntro
        eyebrow="Spot exchange"
        title="Trade with a steady hand."
        description="A focused workspace for reviewing price action and placing a clear, considered order."
      />
      <section className="trade-layout section-block">
        <div className="trade-chart panel">
          <div className="trade-heading">
            <div className="asset-cell">
              <CoinIcon coin={coin} />
              <span>
                <small>Trading pair</small>
                <strong>{coin.symbol} / USDT</strong>
              </span>
            </div>
            <select
              value={coin.id}
              onChange={(event) =>
                selectTradingCoin(
                  coins.find((item) => item.id === event.target.value),
                )
              }
              aria-label="Select trading asset"
            >
              {coins.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.symbol}
                </option>
              ))}
            </select>
          </div>
          <div className="price-line">
            <div>
              <strong>${formatMarketPrice(marketData.price)}</strong>
              <Change value={coin.change} />
            </div>
            <div className="periods">
              {Object.keys(marketIntervals).map((item) => (
                <button
                  className={period === item ? "active" : ""}
                  key={item}
                  onClick={() => setPeriod(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <CandlestickChart
            symbol={coin.symbol}
            period={period}
            onMarketData={updateMarketData}
          />
          <div className="market-stats">
            <div>
              <span>Period high</span>
              <strong>${formatMarketPrice(marketData.high)}</strong>
            </div>
            <div>
              <span>Period low</span>
              <strong>${formatMarketPrice(marketData.low)}</strong>
            </div>
            <div>
              <span>Base volume</span>
              <strong>
                {marketData.volume
                  ? marketData.volume.toLocaleString(undefined, {
                      maximumFractionDigits: 2,
                    })
                  : "Loading…"}
              </strong>
            </div>
          </div>
        </div>
        <div className="order-panel panel">
          <span className="eyebrow">Place order</span>
          <h2>
            {side} {coin.symbol}
          </h2>
          <div className="segmented">
            <button
              className={side === "Buy" ? "active" : ""}
              onClick={() => setSide("Buy")}
            >
              Buy
            </button>
            <button
              className={side === "Sell" ? "active" : ""}
              onClick={() => setSide("Sell")}
            >
              Sell
            </button>
          </div>
          <label>
            Amount <span>{coin.symbol}</span>
            <input
              type="number"
              min="0"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value);
                setOrderPlaced(false);
              }}
            />
          </label>
          <label>
            Market price <span>USDT</span>
            <input value={formatMarketPrice(marketData.price)} readOnly />
          </label>
          <div className="order-total">
            <span>Estimated total</span>
            <strong>${total}</strong>
          </div>
          <button
            className="button button--primary order-button"
            disabled={!Number(amount)}
            onClick={() => setOrderPlaced(true)}
          >
            {side} {coin.symbol}
          </button>
          {orderPlaced && (
            <p className="success-message" role="status">
              <FaShieldAlt /> Demo order confirmed for {amount} {coin.symbol}.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

function PortfolioPage({ navigate }) {
  return (
    <>
      <PageIntro
        eyebrow="Your wealth"
        title="Everything you own, in focus."
        description="Understand your allocation, recent activity, and the assets doing the most work for you."
      />
      <section className="section-block portfolio-page">
        <div className="portfolio-kpis">
          <div>
            <span>Total balance</span>
            <strong>$248,940.20</strong>
            <Change value={8.42} />
          </div>
          <div>
            <span>Available cash</span>
            <strong>$42,885.34</strong>
            <small>USDT balance</small>
          </div>
          <div>
            <span>Monthly return</span>
            <strong>+$19,332.84</strong>
            <small>Across all assets</small>
          </div>
        </div>
        <div className="panel">
          <div className="section-heading compact">
            <div>
              <span className="eyebrow">Allocation</span>
              <h2>Your holdings</h2>
            </div>
            <button className="text-button" onClick={() => navigate("Markets")}>
              Add asset <FaArrowRight />
            </button>
          </div>
          <div className="holdings-table">
            {coins.map((coin) => (
              <div key={coin.id}>
                <span className="asset-cell">
                  <CoinIcon coin={coin} small />
                  <span>
                    <strong>{coin.name}</strong>
                    <small>{coin.amount}</small>
                  </span>
                </span>
                <span>
                  <small>Allocation</small>
                  <strong>{coin.allocation}%</strong>
                </span>
                <span>
                  <small>Value</small>
                  <strong>{coin.value}</strong>
                </span>
                <Change value={coin.change} />
              </div>
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="section-heading compact">
            <div>
              <span className="eyebrow">History</span>
              <h2>Recent activity</h2>
            </div>
          </div>
          <div className="activity-table">
            {transactions.map((item) => (
              <div key={item.id}>
                <span>{item.id}</span>
                <strong>
                  {item.type} {item.asset}
                </strong>
                <span>{item.amount}</span>
                <span>{item.value}</span>
                <em>{item.status}</em>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function EarnPage() {
  const products = [
    {
      icon: FaEthereum,
      title: "ETH staking",
      rate: "3.8% APY",
      copy: "Earn network rewards while keeping your ETH in one place.",
    },
    {
      icon: SiSolana,
      title: "SOL staking",
      rate: "6.2% APY",
      copy: "Put idle Solana to work with flexible unstaking.",
    },
    {
      icon: FaCoins,
      title: "USDT rewards",
      rate: "4.5% APY",
      copy: "A simple way to earn on your stablecoin balance.",
    },
  ];
  return (
    <>
      <PageIntro
        eyebrow="Grow your assets"
        title="Let your crypto keep working."
        description="Flexible earning options with clear rates, clear terms, and no unnecessary complexity."
      />
      <section className="section-block earn-grid">
        {products.map(({ icon: Icon, title, rate, copy }) => (
          <article className="earn-card" key={title}>
            <span className="coin-icon">
              <Icon />
            </span>
            <span className="eyebrow">Flexible</span>
            <h2>{title}</h2>
            <strong>{rate}</strong>
            <p>{copy}</p>
            <button
              className="button button--primary"
              onClick={(event) => {
                event.currentTarget.textContent = "Added to watchlist";
                event.currentTarget.disabled = true;
              }}
            >
              Explore rewards
            </button>
          </article>
        ))}
      </section>
    </>
  );
}

function UtilityPage({ page, navigate }) {
  const content = {
    Profile: [
      "Your Cryptora profile",
      "Review your account identity and membership at a glance.",
    ],
    Settings: [
      "Account settings",
      "Choose how Cryptora looks, feels, and communicates with you.",
    ],
    Security: [
      "Security centre",
      "Keep your account protected with strong, visible safeguards.",
    ],
    About: [
      "Built for confident decisions",
      "Cryptora brings market discovery, trading, and portfolio clarity into one considered experience.",
    ],
    Fees: [
      "Simple, visible fees",
      "Spot trades start at 0.10%, with lower rates available as your monthly volume grows.",
    ],
    Help: [
      "How can we help?",
      "Find answers about funding, trading, rewards, and account security.",
    ],
  };
  const [title, description] = content[page];
  return (
    <>
      <PageIntro eyebrow={page} title={title} description={description} />
      <section className="section-block utility-card">
        <div className="utility-icon">
          {page === "Security" ? (
            <FaLock />
          ) : page === "Profile" ? (
            <FaUser />
          ) : (
            <FaShieldAlt />
          )}
        </div>
        <h2>{page === "Profile" ? "User" : title}</h2>
        <p>
          {page === "Profile"
            ? "Verified member · Personal account"
            : description}
        </p>
        {page === "Profile" && (
          <div className="profile-details">
            <span>
              <small>Email</small>
              <strong>user@example.com</strong>
            </span>
            <span>
              <small>Verification</small>
              <strong>Complete</strong>
            </span>
            <span>
              <small>Account type</small>
              <strong>Personal</strong>
            </span>
          </div>
        )}
        <button
          className="button button--primary"
          onClick={() => navigate("Home")}
        >
          Back to home
        </button>
      </section>
    </>
  );
}

function Footer({ navigate }) {
  return (
    <footer>
      <div className="footer-brand">
        <span className="brand-mark">
          <FaBitcoin />
        </span>
        <div>
          <strong>Cryptora</strong>
          <p>A calmer way to navigate crypto.</p>
        </div>
      </div>
      <div className="footer-links">
        <div>
          <strong>Platform</strong>
          {["Markets", "Trade", "Portfolio", "Earn"].map((item) => (
            <a
              href={`#${item.toLowerCase()}`}
              key={item}
              onClick={() => navigate(item)}
            >
              {item}
            </a>
          ))}
        </div>
        <div>
          <strong>Company</strong>
          {["About", "Fees", "Security"].map((item) => (
            <a
              href={`#${item.toLowerCase()}`}
              key={item}
              onClick={() => navigate(item)}
            >
              {item}
            </a>
          ))}
        </div>
        <div>
          <strong>Support</strong>
          <a href="#help" onClick={() => navigate("Help")}>
            Help centre
          </a>
          <a href="mailto:support@cryptora.example">Contact support</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Cryptora. Demo interface.</span>
        <span>Crypto assets involve risk.</span>
      </div>
    </footer>
  );
}

export default App;
