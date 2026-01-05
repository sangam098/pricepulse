require('dotenv').config()
const express = require('express')

const app = express()
const port = process.env.port || 3000

app.use(express.json())
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html')
})

app.get('/api/search', (req, res) => {
  const query = req.query.q;
  if (!query) {
    return res.status(400).json({ error: 'Query parameter required' });
  }

  // Mock data for demonstration
  const mockProducts = [
    {
      name: 'iPhone 15 Pro',
      prices: [
        { site: 'Amazon', amount: 1299 },
        { site: 'Flipkart', amount: 1299 },
        { site: 'Croma', amount: 1349 },
        { site: 'Reliance Digital', amount: 1329 }
      ]
    },
    {
      name: 'Samsung Galaxy S24',
      prices: [
        { site: 'Amazon', amount: 899 },
        { site: 'Flipkart', amount: 879 },
        { site: 'Croma', amount: 929 },
        { site: 'Reliance Digital', amount: 899 }
      ]
    },
    {
      name: 'MacBook Air M3',
      prices: [
        { site: 'Amazon', amount: 1199 },
        { site: 'Flipkart', amount: 1199 },
        { site: 'Croma', amount: 1249 },
        { site: 'Reliance Digital', amount: 1229 }
      ]
    },
    {
      name: 'Sony WH-1000XM5 Headphones',
      prices: [
        { site: 'Amazon', amount: 299 },
        { site: 'Flipkart', amount: 289 },
        { site: 'Croma', amount: 319 },
        { site: 'Reliance Digital', amount: 309 }
      ]
    },
    {
      name: 'Dell XPS 13 Laptop',
      prices: [
        { site: 'Amazon', amount: 1099 },
        { site: 'Flipkart', amount: 1099 },
        { site: 'Croma', amount: 1149 },
        { site: 'Reliance Digital', amount: 1129 }
      ]
    }
  ];

  // Filter products based on query
  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  res.json(filteredProducts);
})

app.post('/api/compare', (req, res) => {
  // TODO: Implement price comparison
  res.json({ message: 'Compare endpoint' })
})

app.listen(port, () => {
  console.log(`PricePulse app listening on port ${port}`)
})
