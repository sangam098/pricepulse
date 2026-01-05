# PricePulse

A web application for comparing product prices across multiple e-commerce sites.

## Features

- Search for products by name
- Compare prices from multiple e-commerce platforms
- Highlight the best deals automatically
- Responsive design for mobile and desktop

## Supported Sites

Currently includes mock data for:
- Amazon
- Flipkart
- Croma
- Reliance Digital

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open your browser and navigate to `http://localhost:3000`

## API Endpoints

- `GET /` - Serve the main application
- `GET /api/search?q=<query>` - Search for products

## Development

The application consists of:
- `index.js` - Express server with API endpoints
- `public/index.html` - Main HTML page
- `public/styles.css` - Styling
- `public/app.js` - Frontend JavaScript

## Future Enhancements

- Real web scraping integration
- User accounts and price tracking
- Price history charts
- More e-commerce sites
- Product reviews integration

## License

ISC
