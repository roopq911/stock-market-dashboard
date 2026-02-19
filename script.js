// API Configuration - Using Simulated Data (No API key needed)
const USE_SIMULATED_DATA = true; // Set to false when you have a real API key
const API_KEY = 'demo';
const API_URL = 'https://www.alphavantage.co/query';

// Simulated Stock Data
const simulatedStocks = {
    'AAPL': { name: 'Apple Inc.', price: 178.25, change: 2.45, changePercent: 1.39, open: 176.50, high: 179.80, low: 175.90, volume: 52847392 },
    'TSLA': { name: 'Tesla Inc.', price: 248.50, change: -3.20, changePercent: -1.27, open: 251.70, high: 253.40, low: 246.80, volume: 98234567 },
    'MSFT': { name: 'Microsoft Corporation', price: 378.91, change: 5.67, changePercent: 1.52, open: 373.24, high: 380.15, low: 372.50, volume: 23456789 },
    'GOOGL': { name: 'Alphabet Inc.', price: 141.80, change: 1.23, changePercent: 0.87, open: 140.57, high: 142.30, low: 140.20, volume: 18765432 },
    'AMZN': { name: 'Amazon.com Inc.', price: 155.33, change: -0.89, changePercent: -0.57, open: 156.22, high: 157.10, low: 154.80, volume: 45678901 },
    'META': { name: 'Meta Platforms Inc.', price: 352.47, change: 8.92, changePercent: 2.60, open: 343.55, high: 354.20, low: 342.80, volume: 15234567 },
    'NVDA': { name: 'NVIDIA Corporation', price: 495.22, change: 12.34, changePercent: 2.56, open: 482.88, high: 498.50, low: 481.20, volume: 34567890 },
    'IBM': { name: 'IBM Corporation', price: 158.75, change: 0.45, changePercent: 0.28, open: 158.30, high: 159.80, low: 157.90, volume: 4567890 }
};

// State
let currentStock = null;
let watchlist = [];
let stockChart = null;

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const refreshBtn = document.getElementById('refreshBtn');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const stockInfo = document.getElementById('stockInfo');
const chartSection = document.getElementById('chartSection');
const watchlistGrid = document.getElementById('watchlistGrid');
const clearWatchlist = document.getElementById('clearWatchlist');
const themeToggle = document.getElementById('themeToggle');
const watchlistBtn = document.getElementById('watchlistBtn');
const watchlistIcon = document.getElementById('watchlistIcon');

// Initialize
init();

function init() {
    loadWatchlist();
    renderWatchlist();
    setupEventListeners();
    loadTheme();
    
    // Auto-load Apple stock on page load
    setTimeout(() => {
        searchStock('AAPL');
    }, 500);
}

// Event Listeners
function setupEventListeners() {
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    refreshBtn.addEventListener('click', () => {
        if (currentStock) searchStock(currentStock);
    });
    watchlistBtn.addEventListener('click', toggleWatchlist);
    clearWatchlist.addEventListener('click', clearAllWatchlist);
    themeToggle.addEventListener('click', toggleTheme);
    
    // Chart period buttons
    document.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            if (currentStock) fetchChartData(currentStock, e.target.dataset.period);
        });
    });
}

// Search Handler
function handleSearch() {
    const symbol = searchInput.value.trim().toUpperCase();
    if (!symbol) {
        showError('Please enter a stock symbol');
        return;
    }
    searchStock(symbol);
}

async function searchStock(symbol) {
    currentStock = symbol;
    hideAll();
    showLoading();
    
    // Simulate loading delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (USE_SIMULATED_DATA) {
        // Use simulated data
        hideLoading();
        
        if (simulatedStocks[symbol]) {
            displayStockInfoSimulated(simulatedStocks[symbol], symbol);
            generateSimulatedChart(symbol);
            updateWatchlistButton();
        } else {
            showError('Stock symbol not found. Try: AAPL, TSLA, MSFT, GOOGL, AMZN, META, NVDA, IBM');
        }
    } else {
        // Use real API
        try {
            const quoteUrl = `${API_URL}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`;
            const quoteResponse = await fetch(quoteUrl);
            const quoteData = await quoteResponse.json();
            
            hideLoading();
            
            if (quoteData['Global Quote'] && Object.keys(quoteData['Global Quote']).length > 0) {
                displayStockInfo(quoteData['Global Quote'], symbol);
                fetchChartData(symbol, '1D');
                updateWatchlistButton();
            } else if (quoteData['Note']) {
                showError('API limit reached. Please try again later or use a different API key.');
            } else {
                showError('Stock symbol not found. Please try another symbol.');
            }
        } catch (error) {
            hideLoading();
            showError('Failed to fetch stock data. Please try again.');
            console.error('Error:', error);
        }
    }
}

// Display Stock Information (Simulated)
function displayStockInfoSimulated(data, symbol) {
    const price = data.price;
    const change = data.change;
    const changePercent = data.changePercent;
    const open = data.open;
    const high = data.high;
    const low = data.low;
    const volume = data.volume;
    
    document.getElementById('companyName').textContent = data.name;
    document.getElementById('stockSymbol').textContent = symbol;
    document.getElementById('currentPrice').textContent = `$${price.toFixed(2)}`;
    
    const priceChangeEl = document.getElementById('priceChange');
    const changeSign = change >= 0 ? '+' : '';
    priceChangeEl.textContent = `${changeSign}${change.toFixed(2)} (${changeSign}${changePercent.toFixed(2)}%)`;
    priceChangeEl.className = `stat-change ${change >= 0 ? 'positive' : 'negative'}`;
    
    document.getElementById('openPrice').textContent = `$${open.toFixed(2)}`;
    document.getElementById('highPrice').textContent = `$${high.toFixed(2)}`;
    document.getElementById('lowPrice').textContent = `$${low.toFixed(2)}`;
    document.getElementById('volume').textContent = formatVolume(volume);
    document.getElementById('marketCap').textContent = calculateMarketCap(price, volume);
    
    stockInfo.classList.add('active');
}

// Generate Simulated Chart
function generateSimulatedChart(symbol) {
    const stockData = simulatedStocks[symbol];
    const basePrice = stockData.price;
    
    // Generate 30 data points
    const labels = [];
    const prices = [];
    
    for (let i = 30; i >= 0; i--) {
        const date = new Date();
        date.setMinutes(date.getMinutes() - (i * 15));
        labels.push(date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
        
        // Random price variation
        const variation = (Math.random() - 0.5) * 5;
        prices.push(basePrice + variation);
    }
    
    renderChart(labels, prices);
}

// Display Stock Information
function displayStockInfo(data, symbol) {
    const price = parseFloat(data['05. price']);
    const change = parseFloat(data['09. change']);
    const changePercent = parseFloat(data['10. change percent'].replace('%', ''));
    const open = parseFloat(data['02. open']);
    const high = parseFloat(data['03. high']);
    const low = parseFloat(data['04. low']);
    const volume = parseInt(data['06. volume']);
    
    document.getElementById('companyName').textContent = getCompanyName(symbol);
    document.getElementById('stockSymbol').textContent = symbol;
    document.getElementById('currentPrice').textContent = `$${price.toFixed(2)}`;
    
    const priceChangeEl = document.getElementById('priceChange');
    const changeSign = change >= 0 ? '+' : '';
    priceChangeEl.textContent = `${changeSign}${change.toFixed(2)} (${changeSign}${changePercent.toFixed(2)}%)`;
    priceChangeEl.className = `stat-change ${change >= 0 ? 'positive' : 'negative'}`;
    
    document.getElementById('openPrice').textContent = `$${open.toFixed(2)}`;
    document.getElementById('highPrice').textContent = `$${high.toFixed(2)}`;
    document.getElementById('lowPrice').textContent = `$${low.toFixed(2)}`;
    document.getElementById('volume').textContent = formatVolume(volume);
    document.getElementById('marketCap').textContent = calculateMarketCap(price, volume);
    
    stockInfo.classList.add('active');
}

// Fetch Chart Data
async function fetchChartData(symbol, period) {
    try {
        let interval = 'TIME_SERIES_INTRADAY';
        let intervalParam = '&interval=5min';
        
        if (period === '1W' || period === '1M' || period === '3M') {
            interval = 'TIME_SERIES_DAILY';
            intervalParam = '';
        }
        
        const chartUrl = `${API_URL}?function=${interval}&symbol=${symbol}${intervalParam}&apikey=${API_KEY}`;
        const response = await fetch(chartUrl);
        const data = await response.json();
        
        let timeSeriesKey = Object.keys(data).find(key => key.includes('Time Series'));
        if (!timeSeriesKey) {
            console.error('No time series data found');
            return;
        }
        
        const timeSeries = data[timeSeriesKey];
        const dates = Object.keys(timeSeries).reverse();
        const prices = dates.map(date => parseFloat(timeSeries[date]['4. close']));
        
        // Limit data based on period
        let limitedDates = dates;
        let limitedPrices = prices;
        
        if (period === '1D') {
            limitedDates = dates.slice(-78); // Last 6.5 hours
            limitedPrices = prices.slice(-78);
        } else if (period === '1W') {
            limitedDates = dates.slice(-7);
            limitedPrices = prices.slice(-7);
        } else if (period === '1M') {
            limitedDates = dates.slice(-30);
            limitedPrices = prices.slice(-30);
        } else if (period === '3M') {
            limitedDates = dates.slice(-90);
            limitedPrices = prices.slice(-90);
        }
        
        renderChart(limitedDates, limitedPrices);
    } catch (error) {
        console.error('Error fetching chart data:', error);
    }
}

// Render Chart
function renderChart(labels, data) {
    const ctx = document.getElementById('stockChart').getContext('2d');
    
    if (stockChart) {
        stockChart.destroy();
    }
    
    const isPositive = data[data.length - 1] >= data[0];
    const lineColor = isPositive ? '#10b981' : '#ef4444';
    
    stockChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels.map(label => formatChartLabel(label)),
            datasets: [{
                label: 'Price',
                data: data,
                borderColor: lineColor,
                backgroundColor: isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 14 },
                    bodyFont: { size: 13 },
                    callbacks: {
                        label: function(context) {
                            return `Price: $${context.parsed.y.toFixed(2)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        maxTicksLimit: 8
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toFixed(2);
                        }
                    }
                }
            }
        }
    });
    
    chartSection.classList.add('active');
}

// Watchlist Management
function toggleWatchlist() {
    if (!currentStock) return;
    
    const index = watchlist.findIndex(item => item.symbol === currentStock);
    
    if (index > -1) {
        watchlist.splice(index, 1);
    } else {
        const stockData = {
            symbol: currentStock,
            name: document.getElementById('companyName').textContent,
            price: document.getElementById('currentPrice').textContent,
            change: document.getElementById('priceChange').textContent,
            isPositive: document.getElementById('priceChange').classList.contains('positive')
        };
        watchlist.push(stockData);
    }
    
    saveWatchlist();
    renderWatchlist();
    updateWatchlistButton();
}

function updateWatchlistButton() {
    const isInWatchlist = watchlist.some(item => item.symbol === currentStock);
    watchlistIcon.textContent = isInWatchlist ? '❤️' : '🤍';
    watchlistBtn.classList.toggle('active', isInWatchlist);
}

function renderWatchlist() {
    if (watchlist.length === 0) {
        watchlistGrid.innerHTML = '<p class="no-watchlist">No stocks in watchlist. Start adding!</p>';
        return;
    }
    
    watchlistGrid.innerHTML = watchlist.map(stock => `
        <div class="watchlist-card" onclick="searchStock('${stock.symbol}')">
            <button class="remove-watchlist" onclick="event.stopPropagation(); removeFromWatchlist('${stock.symbol}')">×</button>
            <div class="watchlist-symbol">${stock.symbol}</div>
            <div class="watchlist-price">${stock.price}</div>
            <div class="watchlist-change ${stock.isPositive ? 'positive' : 'negative'}">${stock.change}</div>
        </div>
    `).join('');
}

function removeFromWatchlist(symbol) {
    watchlist = watchlist.filter(item => item.symbol !== symbol);
    saveWatchlist();
    renderWatchlist();
    if (currentStock === symbol) updateWatchlistButton();
}

function clearAllWatchlist() {
    if (confirm('Are you sure you want to clear all watchlist items?')) {
        watchlist = [];
        saveWatchlist();
        renderWatchlist();
        updateWatchlistButton();
    }
}

// LocalStorage
function saveWatchlist() {
    localStorage.setItem('stockWatchlist', JSON.stringify(watchlist));
}

function loadWatchlist() {
    const saved = localStorage.getItem('stockWatchlist');
    if (saved) {
        watchlist = JSON.parse(saved);
    }
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('stockTheme', isDark ? 'dark' : 'light');
    
    // Update chart colors if exists
    if (stockChart) {
        const currentPeriod = document.querySelector('.chart-btn.active').dataset.period;
        fetchChartData(currentStock, currentPeriod);
    }
}

function loadTheme() {
    const theme = localStorage.getItem('stockTheme');
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
    }
}

// Utility Functions
function formatVolume(volume) {
    if (volume >= 1000000000) return (volume / 1000000000).toFixed(2) + 'B';
    if (volume >= 1000000) return (volume / 1000000).toFixed(2) + 'M';
    if (volume >= 1000) return (volume / 1000).toFixed(2) + 'K';
    return volume.toString();
}

function calculateMarketCap(price, volume) {
    const marketCap = price * volume * 100; // Rough estimation
    if (marketCap >= 1000000000000) return '$' + (marketCap / 1000000000000).toFixed(2) + 'T';
    if (marketCap >= 1000000000) return '$' + (marketCap / 1000000000).toFixed(2) + 'B';
    if (marketCap >= 1000000) return '$' + (marketCap / 1000000).toFixed(2) + 'M';
    return '$' + marketCap.toFixed(0);
}

function formatChartLabel(label) {
    const date = new Date(label);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    
    if (label.includes(':')) {
        return `${hours}:${minutes.toString().padStart(2, '0')}`;
    } else {
        return `${date.getMonth() + 1}/${date.getDate()}`;
    }
}

function getCompanyName(symbol) {
    const companies = {
        'AAPL': 'Apple Inc.',
        'TSLA': 'Tesla Inc.',
        'MSFT': 'Microsoft Corporation',
        'GOOGL': 'Alphabet Inc.',
        'AMZN': 'Amazon.com Inc.',
        'META': 'Meta Platforms Inc.',
        'NVDA': 'NVIDIA Corporation',
        'AMD': 'Advanced Micro Devices',
        'NFLX': 'Netflix Inc.',
        'DIS': 'The Walt Disney Company'
    };
    return companies[symbol] || symbol;
}

// UI Helpers
function showLoading() {
    loading.classList.add('active');
}

function hideLoading() {
    loading.classList.remove('active');
}

function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.add('active');
}

function hideAll() {
    loading.classList.remove('active');
    errorMessage.classList.remove('active');
    stockInfo.classList.remove('active');
    chartSection.classList.remove('active');
}

// Auto-refresh every 60 seconds (optional)
let autoRefreshInterval;

function startAutoRefresh() {
    autoRefreshInterval = setInterval(() => {
        if (currentStock) {
            console.log('Auto-refreshing stock data...');
            searchStock(currentStock);
        }
    }, 60000); // 60 seconds
}

// Uncomment to enable auto-refresh
// startAutoRefresh();
