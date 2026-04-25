
const products = [
    { name: "Daily Essentials Protein (Vanilla)", price: 450, oldPrice: 500, image: "assets/dailyveni.png", rating: 5, reviews: 32, category: "Protein Powder", type: "Single Pack", flavor: "Vanilla" },
    { name: "Daily Essentials Protein (Chocolate)", price: 550, oldPrice: null, image: "assets/dailychoco.png", rating: 5, reviews: 14, category: "Protein Powder", type: "Single Pack", flavor: "Chocolate" },
    { name: "Whey Protein Powder (Vanilla-50g)", price: 410, oldPrice: 480, image: "assets/wheypro.png", rating: 4, reviews: 27, category: "Protein Powder", type: "Single Pack", flavor: "Vanilla" },
    { name: "No Cow Vanilla Bar", price: 105, oldPrice: null, image: "assets/nocow.png", rating: 1, reviews: 12, category: "Energy Bars", type: "Single Pack", flavor: "Vanilla" },
    { name: "Gelly Bean Turmeric Gum (250g)", price: 800, oldPrice: 1100, image: "assets/turmericgum.png", rating: 4, reviews: 112, category: "Supplements", type: "Single Pack", flavor: "Unflavored" },
    { name: "Blast Berry Raspberry spread", price: 600, oldPrice: 750, image: "assets/bery.png", rating: 3, reviews: 19, category: "Spreads & Butter", type: "Single Pack", flavor: "Unflavored" },
    { name: "Natural Valley Sweet bar", price: 100, oldPrice: null, image: "assets/nat.png", rating: 2, reviews: 88, category: "Energy Bars", type: "Multi Pack", flavor: "Unflavored" },
    { name: "Huel Protein Powder 1000g", price: 900, oldPrice: 1200, image: "assets/huel.png", rating: 4, reviews: 24, category: "Protein Powder", type: "Single Pack", flavor: "Chocolate" },
    { name: "Vegan Protein Chocolate (500g)", price: 350, oldPrice: 400, image: "assets/vegan.png", rating: 5, reviews: 43, category: "Protein Powder", type: "Single Pack", flavor: "Chocolate" },
    { name: "Swanson omega-3 fish oil capsules", price: 1500, oldPrice: 1800, image: "assets/ome3.png", rating: 4, reviews: 56, category: "Supplements", type: "Single Pack", flavor: "Unflavored" },
    { name: "Afterave Essentials", price: 950, oldPrice: 1100, image: "assets/aft.png", rating: 5, reviews: 122, category: "Supplements", type: "Multi Set", flavor: "Unflavored" },
    { name: "Tan Vegan Vitamins 50g", price: 850, oldPrice: null, image: "assets/tan.png", rating: 4, reviews: 94, category: "Supplements", type: "Multi Set", flavor: "Unflavored" },
    { name: "Ancient Nutrition Multi-vitamin", price: 420, oldPrice: 500, image: "assets/anici.png", rating: 5, reviews: 33, category: "Supplements", type: "Single Pack", flavor: "Unflavored" },
    { name: "Lip Nut choco spread", price: 280, oldPrice: null, image: "assets/pip.png", rating: 4, reviews: 18, category: "Spreads & Butter", type: "Single Pack", flavor: "Chocolate" },
    { name: "Happy Jar Almond Butter", price: 350, oldPrice: 400, image: "assets/alm.png", rating: 5, reviews: 67, category: "Spreads & Butter", type: "Single Pack", flavor: "Unflavored" },
    { name: "Happy Jar Peanut Butter", price: 450, oldPrice: 550, image: "assets/peanut.png", rating: 5, reviews: 201, category: "Spreads & Butter", type: "Single Pack", flavor: "Unflavored" },
    { name: "Bourvilla Dark Choco", price: 200, oldPrice: null, image: "assets/bour.png", rating: 4, reviews: 89, category: "Energy Bars", type: "Single Pack", flavor: "Chocolate" },
    { name: "Blueberry Blast Cake", price: 105, oldPrice: null, image: "assets/berycak.png", rating: 4, reviews: 58, category: "Energy Bars", type: "Single Pack", flavor: "Chocolate" }
];


function render(data, containerId, rootLink = "product-detail.html") {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = data.map(p => {
        let link = rootLink === 'products.html' ? 'products.html' : `product-detail.html?name=${encodeURIComponent(p.name)}`;
        return `
        <a href="${link}" class="card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <div>
                <span class="price">₹${p.price.toLocaleString('en-IN')}</span>
                ${p.oldPrice ? `<span class="old-price">₹${p.oldPrice.toLocaleString('en-IN')}</span>` : ""}
            </div>
            ${p.rating ? `<div class="product-rating" style="margin-top:10px; font-size:12px; color:#666;">
                <span class="stars" style="color:#e56b3e; font-size:14px; letter-spacing:1px;">${'★'.repeat(p.rating)}${'☆'.repeat(5 - p.rating)}</span> 
                ${p.reviews} Reviews
            </div>` : ""}
        </a>
        `;
    }).join('');
}

window.updateCounts = function () {
    let wl = JSON.parse(localStorage.getItem('wishlist') || '[]');
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');

    document.querySelectorAll('#wishlist-count').forEach(el => el.innerText = `(${wl.length})`);
    document.querySelectorAll('#order-count').forEach(el => el.innerText = `(${orders.length})`);
}

window.viewWishlist = function () {
    let list = JSON.parse(localStorage.getItem('wishlist') || '[]');
    if (list.length === 0) {
        alert("Your Wishlist is empty.");
        return;
    }
    let input = prompt("❤️ YOUR WISHLIST:\n\n" + list.map((item, i) => `${i + 1}. ${item}`).join('\n') + "\n\nType the number of the item you want to remove inside the box below, or type 'all' to wipe the wishlist.");
    if (input) {
        input = input.trim().toLowerCase();
        if (input === 'all') {
            localStorage.setItem('wishlist', '[]');
            alert("All items cleared off your wishlist.");
        } else {
            let index = parseInt(input) - 1;
            if (index >= 0 && index < list.length) {
                let removed = list.splice(index, 1);
                localStorage.setItem('wishlist', JSON.stringify(list));
                alert(`Removed "${removed[0]}"!`);
            } else alert("Invalid Input.");
        }
        window.updateCounts();
    }
}

window.viewOrders = function () {
    window.location.href = 'cart.html';
}

window.removeOrder = function (index) {
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.splice(index, 1);
    localStorage.setItem('orders', JSON.stringify(orders));
    window.updateCounts();
    window.renderCartVisuals();
}


window.renderCartVisuals = function () {
    const container = document.getElementById('cart-container');
    if (!container) return;

    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    if (orders.length === 0) {
        container.innerHTML = `<div class="cart-empty" style="text-align:center; padding: 60px 0; color:#555; font-size:18px;">Your cart is beautifully empty. <br><br><a href="products.html" style="color:#0d2a1c; font-weight:600; text-decoration:underline;">Start Shopping</a></div>`;
        return;
    }

    let html = ``;
    let total = 0;

    orders.forEach((itemName, index) => {
        const p = products.find(prod => prod.name === itemName);
        if (p) {
            total += p.price;
            html += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <img src="${p.image}" alt="">
                        <span>${p.name}</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:20px;">
                        <span style="font-weight:700;">₹${p.price.toLocaleString('en-IN')}</span>
                        <button class="btn-remove" onclick="removeOrder(${index})" title="Remove Item">×</button>
                    </div>
                </div>
            `;
        } else {
            html += `
                <div class="cart-item">
                    <span>${itemName}</span>
                    <button class="btn-remove" onclick="removeOrder(${index})">×</button>
                </div>
            `;
        }
    });

    html += `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px;">
            <a href="products.html" style="color:#555; text-decoration:underline;">← Continue Shopping</a>
            <div style="font-size:24px;">Total: <strong>₹${total.toLocaleString('en-IN')}</strong></div>
        </div>
        <div style="text-align:right; margin-top:30px;">
            <button class="btn-buy" style="border-radius:4px; padding: 15px 40px; font-size:16px;" onclick="localStorage.setItem('orders', '[]'); alert('Order successful! Secure checkout processing... Returning you to the home page.'); window.location.href='index.html';">Proceed to Checkout</button>
        </div>
    `;

    container.innerHTML = html;
}



document.addEventListener('DOMContentLoaded', () => {
   
    window.updateCounts();
    if (document.getElementById('cart-container')) window.renderCartVisuals();

    const searchInputs = document.querySelectorAll('#global-search');
    searchInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                window.location.href = `products.html?search=${encodeURIComponent(e.target.value)}`;
            }
        });
    });

    if (document.getElementById('home-product-grid')) render(products.slice(0, 4), 'home-product-grid', 'products.html');

    if (document.getElementById('shop-product-grid')) {
        const sortSelect = document.getElementById('sort-select');
        const checkboxes = document.querySelectorAll('.filter-cb');

    
      
        function applyFiltersAndSort() {
            const params = new URLSearchParams(window.location.search);
            const query = (params.get('search') || "").toLowerCase();

            const selectedCats = [];
            const selectedTypes = [];
            const selectedFlavors = [];
            const selectedRatings = [];

            checkboxes.forEach(cb => {
                if (cb.checked) {
                    const text = cb.parentElement.innerText.trim();
                    const heading = cb.closest('.filter-col').querySelector('.filter-title').innerText.trim();

                    if (heading === 'Categories') selectedCats.push(text);
                    if (heading === 'Type') selectedTypes.push(text);
                    if (heading === 'Flavours') selectedFlavors.push(text);
                    if (heading === 'Ratings') selectedRatings.push(parseInt(text.charAt(0)));
                }
            });

            let filtered = products.filter(p => {
                let catMatch = selectedCats.length === 0 || selectedCats.includes(p.category);
                let typeMatch = selectedTypes.length === 0 || selectedTypes.includes(p.type);
                let flavMatch = selectedFlavors.length === 0 || selectedFlavors.includes(p.flavor);
                let ratingMatch = selectedRatings.length === 0 || selectedRatings.some(r => p.rating >= r);
                let searchMatch = query === "" || p.name.toLowerCase().includes(query);
                return catMatch && typeMatch && flavMatch && ratingMatch && searchMatch;
            });

            const countEl = document.querySelector('.product-count');
            if (countEl) countEl.innerText = `Products (${filtered.length})`;

            let val = sortSelect.value;
            if (val === 'alpha-asc') filtered.sort((a, b) => a.name.localeCompare(b.name));
            if (val === 'alpha-desc') filtered.sort((a, b) => b.name.localeCompare(a.name));
            if (val === 'price-low') filtered.sort((a, b) => a.price - b.price);
            if (val === 'price-high') filtered.sort((a, b) => b.price - a.price);

            render(filtered, 'shop-product-grid');
        }

        if (sortSelect) sortSelect.addEventListener('change', applyFiltersAndSort);
        checkboxes.forEach(cb => cb.addEventListener('change', applyFiltersAndSort));

        applyFiltersAndSort();

        const filterBtn = document.getElementById('filterToggleBtn');
        const filterPanel = document.getElementById('filterPanel');

        if (filterBtn && filterPanel) {
            filterBtn.addEventListener('click', () => {
                if (filterPanel.style.display === 'none' || filterPanel.style.display === '') filterPanel.style.display = 'flex';
                else filterPanel.style.display = 'none';
            });
        }

        const gridBtn = document.querySelector('.grid-view');
        const listBtn = document.querySelector('.list-view');
        const productGrid = document.getElementById('shop-product-grid');

        if(gridBtn && listBtn && productGrid) {
            gridBtn.addEventListener('click', () => {
                productGrid.classList.remove('list-view-active');
                gridBtn.classList.add('active');
                listBtn.classList.remove('active');
            });
            listBtn.addEventListener('click', () => {
                productGrid.classList.add('list-view-active');
                listBtn.classList.add('active');
                gridBtn.classList.remove('active');
            });
        }
    }

    if (document.getElementById('product-detail-container')) {
        const params = new URLSearchParams(window.location.search);
        const productName = params.get('name');
        const product = products.find(p => p.name === productName) || products[0];

        document.getElementById('breadcrumb-name').innerText = product.name;
        document.getElementById('pd-image').src = product.image;
        document.getElementById('pd-title').innerText = product.name;
        document.getElementById('pd-price').innerText = `₹${product.price.toLocaleString('en-IN')}`;
        if (product.oldPrice) document.getElementById('pd-old-price').innerText = `₹${product.oldPrice.toLocaleString('en-IN')}`;

        const ratingHtml = `<span style="color:#e56b3e; font-size:16px;">${'★'.repeat(product.rating || 5)}${'☆'.repeat(5 - (product.rating || 5))}</span> <span style="font-size:13px; color:#555;">| ${product.reviews || 0} Reviews</span>`;
        document.getElementById('pd-rating').innerHTML = ratingHtml;

        const buyBtn = document.getElementById('pdBuyBtn');
        const addCartBtn = document.querySelector('.btn-add');
        const wishBtn = document.getElementById('pdWishlistBtn');

        let currentWl = JSON.parse(localStorage.getItem('wishlist') || '[]');
        if (currentWl.includes(product.name)) {
            wishBtn.innerText = '♥ REMOVE FROM WISHLIST';
            wishBtn.style.color = '#e41e26';
        }

   
        buyBtn.addEventListener('click', () => {
            let orders = JSON.parse(localStorage.getItem('orders') || '[]');
            orders.push(product.name);
            localStorage.setItem('orders', JSON.stringify(orders));
            window.updateCounts();
            window.location.href = 'success.html';
        });

        
        if (addCartBtn) {
            addCartBtn.addEventListener('click', () => {
                let orders = JSON.parse(localStorage.getItem('orders') || '[]');
                orders.push(product.name);
                localStorage.setItem('orders', JSON.stringify(orders));
                window.updateCounts();
                alert(`Added ${product.name} seamlessly to your cart!`);
            });
        }

        wishBtn.addEventListener('click', () => {
            let wl = JSON.parse(localStorage.getItem('wishlist') || '[]');
            if (!wl.includes(product.name)) {
                wl.push(product.name);
                localStorage.setItem('wishlist', JSON.stringify(wl));
                wishBtn.innerText = '♥ REMOVE FROM WISHLIST';
                wishBtn.style.color = '#e41e26';
            } else {
                wl = wl.filter(name => name !== product.name);
                localStorage.setItem('wishlist', JSON.stringify(wl));
                wishBtn.innerText = '♡ WISHLIST';
                wishBtn.style.color = '#111';
            }
            window.updateCounts();
        });
    }
});
