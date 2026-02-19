# 📈 Stock Market Dashboard

A modern, real-time stock market dashboard that displays stock prices, charts, market data, and allows users to track their favorite stocks using the Alpha Vantage API.

## 📋 Project Description

The Stock Market Dashboard is a web application that displays real-time stock market data such as stock prices, daily change, charts, and company information. This project demonstrates API integration, data visualization with Chart.js, asynchronous JavaScript, and building professional dashboard interfaces.

## ✨ Features

### Core Features

#### 🔍 Stock Search
- ✅ Search by stock symbol (AAPL, TSLA, MSFT, etc.)
- ✅ Quick access to popular stocks
- ✅ Real-time data fetching
- ✅ Enter key support

#### 💲 Stock Information Display
- ✅ **Company Name** and symbol
- ✅ **Current Price** with live updates
- ✅ **Opening Price**
- ✅ **High & Low** prices
- ✅ **Volume** with formatted numbers
- ✅ **Market Cap** estimation
- ✅ **Price Change** with percentage
- ✅ **Color-coded indicators** (Green for profit, Red for loss)

#### 📊 Interactive Price Chart
- ✅ Historical price visualization
- ✅ Line chart with Chart.js
- ✅ Multiple time periods:
  - 1 Day (intraday)
  - 1 Week
  - 1 Month
  - 3 Months
- ✅ Smooth animations
- ✅ Hover tooltips with price details
- ✅ Color-coded based on performance

#### 🔄 Real-Time Updates
- ✅ Manual refresh button
- ✅ Auto-refresh capability (optional)
- ✅ Loading indicators
- ✅ Smooth transitions

#### ❌ Error Handling
- ✅ Stock not found messages
- ✅ API limit warnings
- ✅ Network error handling
- ✅ User-friendly error displays

#### 📱 Responsive Design
- ✅ Mobile-optimized layout
- ✅ Tablet-friendly interface
- ✅ Desktop full experience
- ✅ Adaptive grid system

### Bonus Features

- ⭐ **Watchlist System**: Save and track favorite stocks
- 💾 **LocalStorage**: Persist watchlist across sessions
- 🌓 **Dark/Light Theme**: Toggle between themes
- 🌍 **Market Overview**: S&P 500, Dow Jones, NASDAQ indices
- 🎨 **Professional UI**: Clean, modern dashboard design
- 📊 **Chart Periods**: Multiple timeframe options
- 🔢 **Formatted Numbers**: Volume and market cap formatting
- ⚡ **Quick Stock Chips**: One-click popular stock access

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Modern styling, Grid, Flexbox, Animations
- **JavaScript (ES6)** - Async/Await, Fetch API, DOM manipulation
- **Chart.js** - Interactive data visualization
- **Alpha Vantage API** - Real-time stock market data
- **LocalStorage** - Data persistence
- **Google Fonts** - Inter font family

## 📁 Project Structure

```
stock-market-dashboard/
│
├── index.html      # Main HTML structure
├── style.css       # Styling and responsive design
├── script.js       # API integration and functionality
└── README.md       # Project documentation
```

## 🚀 Setup Instructions

### Step 1: Get Your Free API Key

1. Visit [Alpha Vantage](https://www.alphavantage.co/support/#api-key)
2. Click **"GET YOUR FREE API KEY TODAY"**
3. Fill in your details (name, email, organization)
4. Click **"GET FREE API KEY"**
5. Copy your API key

**Note**: Free tier includes 25 API requests per day.

### Step 2: Configure the App

1. Open `script.js`
2. Find line 2: `const API_KEY = 'YOUR_API_KEY';`
3. Replace `'YOUR_API_KEY'` with your actual API key
4. Save the file

Example:
```javascript
const API_KEY = 'DEMO'; // Replace with your key
```

### Step 3: Run the App

1. Open `index.html` in your web browser
2. Start searching for stocks!

## 📖 How to Use

### Searching for Stocks

1. **Enter Symbol**: Type a stock symbol (e.g., AAPL, TSLA, MSFT)
2. **Click Search** or press Enter
3. **View Results**: Stock information and chart appear
4. **Quick Access**: Click popular stock chips for instant search

### Viewing Stock Details

The dashboard displays:
- Current price with real-time updates
- Price change (amount and percentage)
- Opening, high, and low prices
- Trading volume
- Estimated market capitalization
- Interactive price chart

### Using the Chart

1. **View Chart**: Automatically loads after searching
2. **Change Period**: Click 1D, 1W, 1M, or 3M buttons
3. **Hover**: See exact prices at specific times
4. **Color Coding**: Green for gains, red for losses

### Managing Watchlist

1. **Add to Watchlist**: Search a stock, click "🤍 Watchlist"
2. **View Watchlist**: Scroll to "My Watchlist" section
3. **Quick Access**: Click any watchlist card to view details
4. **Remove**: Click × button on watchlist card
5. **Clear All**: Click "Clear All" to remove all stocks

### Refreshing Data

- **Manual**: Click "🔄 Refresh" button
- **Auto**: Uncomment auto-refresh code in script.js (line 385)

### Theme Toggle

- Click 🌙 icon to switch to dark theme
- Click ☀️ icon to switch back to light theme
- Theme preference is saved automatically

## 🎯 API Integration

### Alpha Vantage Endpoints Used

#### Global Quote (Current Price)
```
GET https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=AAPL&apikey=YOUR_KEY
```

#### Intraday Data (1 Day Chart)
```
GET https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=AAPL&interval=5min&apikey=YOUR_KEY
```

#### Daily Data (Weekly/Monthly Charts)
```
GET https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=AAPL&apikey=YOUR_KEY
```

### Response Handling

The app handles:
- ✅ Successful responses
- ❌ Invalid symbols
- ⚠️ API rate limits
- 🔄 Network errors
- ⏳ Loading states

## 💡 Key Features Explained

### Real-Time Stock Data

Fetches live data from Alpha Vantage:
```javascript
async function searchStock(symbol) {
    const response = await fetch(quoteUrl);
    const data = await response.json();
    displayStockInfo(data['Global Quote'], symbol);
}
```

### Interactive Charts

Uses Chart.js for visualization:
- Line charts with smooth curves
- Responsive canvas
- Hover tooltips
- Color-coded performance
- Multiple timeframes

### Watchlist Persistence

Saves favorites to localStorage:
```javascript
localStorage.setItem('stockWatchlist', JSON.stringify(watchlist));
```

### Price Change Indicators

Dynamic color coding:
- **Green**: Positive change (profit)
- **Red**: Negative change (loss)
- Percentage and dollar amount displayed

### Number Formatting

- **Volume**: 1.5M, 2.3B format
- **Market Cap**: $500B, $1.2T format
- **Prices**: 2 decimal places

## 📱 Supported Stock Symbols

Search any valid stock symbol:
- **Tech**: AAPL, MSFT, GOOGL, AMZN, META, NVDA
- **Auto**: TSLA, F, GM
- **Finance**: JPM, BAC, GS
- **Retail**: WMT, TGT, COST
- **Entertainment**: DIS, NFLX

## 🎓 Learning Outcomes

This project teaches:

### API Integration
- Making HTTP requests with Fetch API
- Handling JSON responses
- Working with financial APIs
- API key management
- Rate limit handling

### Data Visualization
- Chart.js implementation
- Dynamic chart updates
- Multiple data series
- Responsive charts

### Asynchronous JavaScript
- Promises and async/await
- Error handling in async code
- Loading states
- Data fetching patterns

### DOM Manipulation
- Dynamic content rendering
- Real-time updates
- Event handling
- State management

### Financial Concepts
- Stock prices and changes
- Market capitalization
- Trading volume
- Price charts and trends

## 🚀 Future Enhancements

- [ ] Multiple stock comparison
- [ ] Portfolio tracking
- [ ] Price alerts and notifications
- [ ] News integration
- [ ] Fundamental data (P/E ratio, EPS)
- [ ] Dividend information
- [ ] Historical performance analysis
- [ ] Export data to CSV
- [ ] Candlestick charts
- [ ] Technical indicators (RSI, MACD)
- [ ] Cryptocurrency support
- [ ] Real-time WebSocket updates

## 🐛 Troubleshooting

### "Please add your Alpha Vantage API key" Error
- Replace `YOUR_API_KEY` in `script.js` line 2
- Verify you copied the entire key

### "API limit reached" Error
- Free tier: 25 requests/day
- Wait 24 hours or upgrade plan
- Use DEMO key for testing (limited stocks)

### "Stock symbol not found" Error
- Check symbol spelling (e.g., AAPL not APPLE)
- Use official ticker symbols
- Try popular stocks first

### Chart Not Displaying
- Check browser console for errors
- Verify Chart.js CDN is loaded
- Ensure API returned data

### No Data Showing
- Check internet connection
- Verify API key is correct
- Check browser console for errors

## 📊 Popular Stock Symbols

### Technology
- AAPL - Apple
- MSFT - Microsoft
- GOOGL - Google
- AMZN - Amazon
- META - Meta (Facebook)
- NVDA - NVIDIA
- AMD - AMD

### Automotive
- TSLA - Tesla
- F - Ford
- GM - General Motors

### Finance
- JPM - JPMorgan Chase
- BAC - Bank of America
- V - Visa

## 🎨 Design Features

- **Color Scheme**: Green/Red for market indicators
- **Typography**: Inter font family
- **Layout**: Card-based dashboard design
- **Animations**: Smooth transitions and hover effects
- **Icons**: Emoji-based for universal compatibility
- **Charts**: Professional financial charts

## 📝 Code Structure

### HTML
- Semantic markup
- Accessible elements
- Grid-based layout
- Canvas for charts

### CSS
- CSS Variables for theming
- Flexbox and Grid layouts
- Responsive breakpoints
- Smooth animations

### JavaScript
- Modular functions
- Async/await patterns
- Error handling
- State management
- Chart.js integration

## 📄 License

Free to use for educational purposes

## 👨💻 Author

Created as part of 25 Mini Projects series

---

**Start tracking stocks today! 📈💰**

## 📞 Support

If you encounter issues:
1. Check Troubleshooting section
2. Verify API key is correct
3. Check browser console
4. Ensure internet connection
5. Try DEMO key for testing

**Happy Trading! 💹✨**
