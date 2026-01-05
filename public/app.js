document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const resultsDiv = document.getElementById('results');

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    async function performSearch() {
        const query = searchInput.value.trim();
        if (!query) {
            alert('Please enter a product name');
            return;
        }

        resultsDiv.innerHTML = '<p>Searching...</p>';

        try {
            const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
            const data = await response.json();

            displayResults(data);
        } catch (error) {
            console.error('Search error:', error);
            resultsDiv.innerHTML = '<p>Error occurred while searching. Please try again.</p>';
        }
    }

    function displayResults(products) {
        if (!products || products.length === 0) {
            resultsDiv.innerHTML = '<p>No products found.</p>';
            return;
        }

        resultsDiv.innerHTML = products.map(product => {
            const minPrice = Math.min(...product.prices.map(p => p.amount));
            return `
                <div class="product-card">
                    <div class="product-title">${product.name}</div>
                    <div class="price-info">
                        ${product.prices.map(price => `
                            <div class="price-item ${price.amount === minPrice ? 'best-price' : ''}">
                                <div class="site">${price.site}</div>
                                <div class="price">₹${price.amount}</div>
                                ${price.amount === minPrice ? '<span class="best-deal">Best Deal!</span>' : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }
});
