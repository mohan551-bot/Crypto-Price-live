
import { useEffect, useState, useMemo } from "react"
import { fetchCryptos } from "../api/CoinGecko"
import { CryptoCard } from "../components/CryptoCard"
import { Footer } from "../components/Footer"

export const Home = () => {

    const [cryptoList, setCryptoList] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false)
    const [viewMode, setViewMode] = useState("grid")
    const [sortBy, setSortBy] = useState("market_cap_rank")
    const [searchQuery, setSearchQuery] = useState("")

    useEffect(() => {
        const interval = setInterval(fetchCryptos, 3000)

        return () => clearInterval(interval)
    }, [])


    useEffect(() => {
        const fetchCryptoData = async () => {
            setIsLoading(true);
            setIsError(false);
            try {
                const data = await fetchCryptos()
                setCryptoList(data)
            } catch (err) {
                console.error("Error fetching crypto:", err)
                setIsError(true)
            } finally {
                setIsLoading(false)
            }
        }
        fetchCryptoData();
    }, [])

    const processedData = useMemo(() => {
        return [...cryptoList]
            .filter((crypto) =>
                crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .sort((a, b) => {
                switch (sortBy) {
                    case "market_cap_rank":
                        return (a.market_cap_rank || 0) - (b.market_cap_rank || 0)
                    case "name":
                        return a.name.localeCompare(b.name)
                    case "price":
                        return (a.current_price || 0) - (b.current_price || 0)
                    case "Price_desc":
                        return (b.current_price || 0) - (a.current_price || 0)
                    case "change":
                        return (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0)
                    case "market_cap":
                        return (b.market_cap || 0) - (a.market_cap || 0)
                    default:
                        return 0
                }
            })
    }, [cryptoList, searchQuery, sortBy])

    return (
        <div className="app">
            <header className="header">
                <div className="header-content">
                    <div className="logo-section">
                        <h1>₿ Crypto Tracker</h1>
                        <p>Real-time cryptocurrency prices and market data </p>
                    </div>

                    <div className="search-section">
                        <input type="text" placeholder="Search cryptos..."
                            className="search-input"
                            onChange={(e) => setSearchQuery(e.target.value)}
                            value={searchQuery}
                            aria-label="Search cryptocurrencies"
                        />
                    </div>
                </div>

            </header>

            <div className="controls">
                <div className="filter-group">
                    <label>Sort by:</label>
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="market_cap_rank">Rank</option>
                        <option value="name">Name</option>
                        <option value="price">Price (Low to High)</option>
                        <option value="Price_desc">Price (High to Low)</option>
                        <option value="change">24h Change</option>
                        <option value="market_cap">Market Cap</option>
                    </select>
                </div>

                <div className="view-toggle">
                    <button
                        type="button"
                        className={viewMode === "grid" ? "active" : ""}
                        onClick={() => setViewMode("grid")}
                        aria-label="Switch to grid view"
                    >
                        Grid
                    </button>
                    <button
                        type="button"
                        className={viewMode === "list" ? "active" : ""}
                        onClick={() => setViewMode("list")}
                        aria-label="Switch to list view"
                    >
                        List
                    </button>
                </div>

            </div>

            {isError ? (
                <div className="error-message">
                    <p>Failed to load crypto data. Please try again later.</p>
                </div>
            ) : isLoading ? (
                <div className="loading">
                    <div className="spinner" />
                    <p>Loading crypto data...</p>
                </div>
            ) : (
                <div className={`crypto-container ${viewMode}`}>
                    {processedData.length > 0 ? (
                        processedData.map((crypto, index) => (
                            <CryptoCard crypto={crypto} key={crypto.id} index={index} />
                        ))
                    ) : (
                        <p className="no-results">No cryptocurrencies found.</p>
                    )}
                </div>
            )}

            <Footer />
        </div>
    )
}