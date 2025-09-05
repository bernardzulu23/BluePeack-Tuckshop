// Global Variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = [];

// Sample Products Data
const sampleProducts = [
    {
        id: 1,
        name: "Coca Cola",
        price: 1.50,
        category: "beverages",
        description: "Classic refreshing cola drink",
        image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 50
    },
    {
        id: 2,
        name: "Bottled Water",
        price: 1.00,
        category: "beverages",
        description: "Pure spring water",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 100
    },
    {
        id: 3,
        name: "Orange Juice",
        price: 2.25,
        category: "beverages",
        description: "Fresh squeezed orange juice",
        image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 30
    },
    {
        id: 4,
        name: "Potato Chips",
        price: 1.75,
        category: "snacks",
        description: "Crispy salted potato chips",
        image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 40
    },
    {
        id: 5,
        name: "Chocolate Bar",
        price: 2.00,
        category: "treats",
        description: "Milk chocolate bar",
        image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 25
    },
    {
        id: 6,
        name: "Mixed Nuts",
        price: 3.50,
        category: "healthy",
        description: "Assorted roasted nuts",
        image: "https://images.unsplash.com/photo-1599599810694-57a2ca8276a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 20
    },
    {
        id: 7,
        name: "Energy Bar",
        price: 2.75,
        category: "healthy",
        description: "Protein-packed energy bar",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 35
    },
    {
        id: 8,
        name: "Cookies",
        price: 1.25,
        category: "treats",
        description: "Homemade chocolate chip cookies",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 45
    },
    {
        id: 9,
        name: "Pretzels",
        price: 1.50,
        category: "snacks",
        description: "Salted twisted pretzels",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 30
    },
    {
        id: 10,
        name: "Apple",
        price: 0.75,
        category: "healthy",
        description: "Fresh red apple",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 60
    },
    {
        id: 11,
        name: "Coffee",
        price: 2.50,
        category: "beverages",
        description: "Freshly brewed coffee",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 40
    },
    {
        id: 12,
        name: "Granola Bar",
        price: 1.95,
        category: "healthy",
        description: "Oats and honey granola bar",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        stock: 25
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    products = sampleProducts;
    loadProducts();
    updateCartUI();
    initializeEventListeners();
});

// Event Listeners
function initializeEventListeners() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

// Product Functions
function loadProducts(category = 'all') {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);

    productsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products found in this category.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="product-actions">
                <div class="quantity-selector">
                    <button type="button" class="quantity-btn" onclick="changeQuantity(${product.id}, -1)">-</button>
                    <input type="number" class="quantity-input" id="qty-${product.id}" value="1" min="1" max="${product.stock}">
                    <button type="button" class="quantity-btn" onclick="changeQuantity(${product.id}, 1)">+</button>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
            <div class="stock-info">
                <small>Stock: ${product.stock} available</small>
            </div>
        </div>
    `;

    return card;
}

function filterProducts(category) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Load filtered products
    loadProducts(category);
}

function changeQuantity(productId, change) {
    const qtyInput = document.getElementById(`qty-${productId}`);
    if (!qtyInput) return;

    let newValue = parseInt(qtyInput.value) + change;
    const product = products.find(p => p.id === productId);
    
    if (newValue < 1) newValue = 1;
    if (newValue > product.stock) newValue = product.stock;
    
    qtyInput.value = newValue;
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const qtyInput = document.getElementById(`qty-${productId}`);
    const quantity = parseInt(qtyInput.value);

    if (!product || quantity <= 0) return;

    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity <= product.stock) {
            existingItem.quantity = newQuantity;
        } else {
            showMessage(`Only ${product.stock} items available in stock`, 'error');
            return;
        }
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    // Reset quantity input
    qtyInput.value = 1;

    // Update UI and save to localStorage
    updateCartUI();
    saveCart();
    showMessage(`${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCart();
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (!item || !product) return;

    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    if (newQuantity > product.stock) {
        showMessage(`Only ${product.stock} items available`, 'error');
        return;
    }

    item.quantity = newQuantity;
    updateCartUI();
    saveCart();
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    // Update cart items
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-quantity">
                            <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `).join('');
        }
    }

    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) {
        cartTotal.textContent = total.toFixed(2);
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.toggle('active');
        cartOverlay.classList.toggle('active');
        
        // Prevent body scroll when cart is open
        if (cartSidebar.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Checkout Function
function checkout() {
    if (cart.length === 0) {
        showMessage('Your cart is empty!', 'error');
        return;
    }

    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // For demo purposes, we'll simulate a payment process
    // In a real application, you would integrate with a payment processor like Stripe
    
    const confirmPayment = confirm(`Total: $${total.toFixed(2)}\n\nProceed with payment?`);
    
    if (confirmPayment) {
        // Simulate payment processing
        showMessage('Processing payment...', 'info');
        
        setTimeout(() => {
            // Simulate successful payment
            showMessage('Payment successful! Thank you for your order.', 'success');
            
            // Clear cart
            cart = [];
            updateCartUI();
            saveCart();
            toggleCart();
            
            // In a real application, you would:
            // 1. Send order to backend
            // 2. Update inventory
            // 3. Send confirmation email
            // 4. Generate receipt
            
        }, 2000);
    }
}

// Stripe Integration (for real payment processing)
function initializeStripe() {
    // This would be used for real Stripe integration
    // const stripe = Stripe('your-publishable-key-here');
    // Implementation would go here
}

// Utility Functions
function showMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());

    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    // Insert at top of page
    const header = document.querySelector('.header');
    if (header) {
        header.insertAdjacentElement('afterend', messageDiv);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    // Simulate form submission
    showMessage('Sending message...', 'info');
    
    setTimeout(() => {
        showMessage('Message sent successfully! We\'ll get back to you soon.', 'success');
        e.target.reset();
    }, 1000);

    // In a real application, you would send this data to your backend
    console.log('Contact form submission:', { name, email, message });
}

// Search functionality (bonus feature)
function searchProducts(query) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    
    const productsGrid = document.getElementById('products-grid');
    if (productsGrid) {
        productsGrid.innerHTML = '';
        
        if (filteredProducts.length === 0) {
            productsGrid.innerHTML = '<p class="no-products">No products found matching your search.</p>';
        } else {
            filteredProducts.forEach(product => {
                const productCard = createProductCard(product);
                productsGrid.appendChild(productCard);
            });
        }
    }
}

// Admin Functions (for managing products)
function addProduct(productData) {
    const newId = Math.max(...products.map(p => p.id)) + 1;
    const newProduct = {
        id: newId,
        ...productData
    };
    
    products.push(newProduct);
    loadProducts();
    
    // In a real application, you would save this to a database
    console.log('Product added:', newProduct);
}

function updateProduct(productId, updates) {
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
        products[productIndex] = { ...products[productIndex], ...updates };
        loadProducts();
        
        // In a real application, you would update this in a database
        console.log('Product updated:', products[productIndex]);
    }
}

function deleteProduct(productId) {
    products = products.filter(p => p.id !== productId);
    loadProducts();
    
    // In a real application, you would delete this from a database
    console.log('Product deleted:', productId);
}

// Analytics Functions (bonus feature)
function trackPurchase(items, total) {
    // In a real application, you would send this data to analytics services
    console.log('Purchase tracked:', { items, total, timestamp: new Date() });
}

function getPopularProducts() {
    // This would typically come from your backend analytics
    return products.sort((a, b) => (b.purchases || 0) - (a.purchases || 0)).slice(0, 5);
}

// Export functions for potential use in other scripts
window.BluePeackShop = {
    addToCart,
    removeFromCart,
    updateCartQuantity,
    toggleCart,
    filterProducts,
    searchProducts,
    checkout,
    addProduct,
    updateProduct,
    deleteProduct
};