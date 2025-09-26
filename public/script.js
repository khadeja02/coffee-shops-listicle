// Main JavaScript for Coffee Shop Listicle

document.addEventListener('DOMContentLoaded', function() {
    loadShops();
});

async function loadShops() {
    try {
        const response = await fetch('/api/shops');
        const shops = await response.json();
        
        displayShops(shops);
    } catch (error) {
        console.error('Error loading shops:', error);
        document.getElementById('shops-list').innerHTML = `
            <article>
                <header>
                    <h2>Error Loading Coffee Shops</h2>
                </header>
                <p>Sorry, we couldn't load the coffee shops at this time. Please try again later.</p>
            </article>
        `;
    }
}

function displayShops(shops) {
    const shopsList = document.getElementById('shops-list');
    
    shopsList.innerHTML = shops.map(shop => `
        <article class="shop-card" onclick="navigateToShop(${shop.id})">
            <img src="/images/${shop.image}" alt="${shop.name}" class="shop-image" onerror="this.src='data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"200\" viewBox=\"0 0 300 200\"><rect width=\"300\" height=\"200\" fill=\"%23ddd\"/><text x=\"50%\" y=\"50%\" text-anchor=\"middle\" dy=\".3em\" fill=\"%23999\">Image not found</text></svg>'">
            
            <header>
                <h3>${shop.name}</h3>
                <div class="shop-meta">
                    <span class="rating">⭐ ${shop.rating}/5</span>
                    <span class="price">${shop.priceRange}</span>
                    <span class="location">📍 ${shop.location}</span>
                </div>
            </header>
            
            <p>${shop.description}</p>
            
            <div class="shop-specialty">
                ✨ ${shop.specialty}
            </div>
            
            <footer>
                <small><strong>Hours:</strong> ${shop.hours}</small>
            </footer>
        </article>
    `).join('');
}

function navigateToShop(shopId) {
    window.location.href = `/shops/${shopId}`;
}

// Add some interactive features
document.addEventListener('click', function(e) {
    // Add click animation to cards
    if (e.target.closest('.shop-card')) {
        const card = e.target.closest('.shop-card');
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);
    }
});