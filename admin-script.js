// Admin Panel JavaScript

// Global Variables
let currentSection = 'dashboard';
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let adminSettings = JSON.parse(localStorage.getItem('adminSettings')) || {
    storeName: 'Bluepeack Shop',
    storeEmail: 'info@bluepeackshop.com',
    storePhone: '(555) 123-4567',
    storeAddress: 'Community Center Main Hall\n123 Community Street'
};

// Initialize Admin Panel
document.addEventListener('DOMContentLoaded', function() {
    initializeAdmin();
    loadDashboardData();
    loadProductsTable();
    setupEventListeners();
});

// Initialize Admin Functions
function initializeAdmin() {
    // Check if user is authenticated (in a real app, this would be more secure)
    const isAuthenticated = localStorage.getItem('adminAuthenticated');
    if (!isAuthenticated) {
        // In a real application, redirect to login page
        console.log('Admin authentication required');
    }
    
    // Load initial section
    showSection('dashboard');
}

// Section Navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update sidebar navigation
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`[onclick="showSection('${sectionId}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    currentSection = sectionId;
    
    // Load section-specific data
    switch(sectionId) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'products':
            loadProductsTable();
            break;
        case 'orders':
            loadOrdersTable();
            break;
        case 'analytics':
            loadAnalytics();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

// Dashboard Functions
function loadDashboardData() {
    // Calculate stats
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const totalProducts = products.length;
    const totalCustomers = new Set(orders.map(order => order.customerEmail)).size;
    
    // Update stats display
    updateElement('total-revenue', `$${totalRevenue.toFixed(2)}`);
    updateElement('total-orders', totalOrders);
    updateElement('total-products', totalProducts);
    updateElement('total-customers', totalCustomers);
    
    // Load recent orders
    loadRecentOrders();
    
    // Load low stock alerts
    loadLowStockAlerts();
}

function loadRecentOrders() {
    const recentOrdersContainer = document.getElementById('recent-orders');
    const recentOrders = orders.slice(-5).reverse();
    
    if (recentOrders.length === 0) {
        recentOrdersContainer.innerHTML = '<p>No recent orders</p>';
        return;
    }
    
    recentOrdersContainer.innerHTML = recentOrders.map(order => `
        <div class="recent-order">
            <div class="order-info">
                <strong>Order #${order.id}</strong>
                <span class="order-date">${new Date(order.date).toLocaleDateString()}</span>
            </div>
            <div class="order-total">$${order.total.toFixed(2)}</div>
        </div>
    `).join('');
}

function loadLowStockAlerts() {
    const lowStockContainer = document.getElementById('low-stock-alert');
    const lowStockProducts = products.filter(product => product.stock < 10);
    
    if (lowStockProducts.length === 0) {
        lowStockContainer.innerHTML = '<p>All products are well stocked</p>';
        return;
    }
    
    lowStockContainer.innerHTML = lowStockProducts.map(product => `
        <div class="low-stock-item">
            <strong>${product.name}</strong>
            <span class="stock-count">${product.stock} remaining</span>
        </div>
    `).join('');
}

// Products Management
function loadProductsTable() {
    const tableBody = document.getElementById('products-table-body');
    
    if (products.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="no-data">No products found</td></tr>';
        return;
    }
    
    tableBody.innerHTML = products.map(product => `
        <tr>
            <td>
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/50x50?text=No+Image'">
            </td>
            <td>${product.name}</td>
            <td>${capitalizeFirst(product.category)}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteProductConfirm(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function showAddProductModal() {
    const modal = document.getElementById('add-product-modal');
    modal.classList.add('active');
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Populate edit form
    document.getElementById('edit-product-id').value = product.id;
    document.getElementById('edit-product-name').value = product.name;
    document.getElementById('edit-product-description').value = product.description;
    document.getElementById('edit-product-price').value = product.price;
    document.getElementById('edit-product-stock').value = product.stock;
    document.getElementById('edit-product-category').value = product.category;
    document.getElementById('edit-product-image').value = product.image;
    
    // Show modal
    const modal = document.getElementById('edit-product-modal');
    modal.classList.add('active');
}

function deleteProductConfirm(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (confirm(`Are you sure you want to delete "${product.name}"?`)) {
        deleteProductFromArray(productId);
        loadProductsTable();
        showAdminMessage('Product deleted successfully', 'success');
    }
}

function deleteProductFromArray(productId) {
    const index = products.findIndex(p => p.id === productId);
    if (index !== -1) {
        products.splice(index, 1);
        // In a real application, you would also delete from the database
        saveProductsToStorage();
    }
}

// Orders Management
function loadOrdersTable() {
    const tableBody = document.getElementById('orders-table-body');
    
    if (orders.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="no-data">No orders found</td></tr>';
        return;
    }
    
    tableBody.innerHTML = orders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.customerName || 'Guest'}</td>
            <td>${new Date(order.date).toLocaleDateString()}</td>
            <td>$${order.total.toFixed(2)}</td>
            <td>
                <span class="status-badge ${order.status}">
                    ${capitalizeFirst(order.status)}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" onclick="viewOrder(${order.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteOrder(${order.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function viewOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    // In a real application, you would show a detailed order modal
    alert(`Order Details:\nID: ${order.id}\nTotal: $${order.total.toFixed(2)}\nStatus: ${order.status}`);
}

function deleteOrder(orderId) {
    if (confirm('Are you sure you want to delete this order?')) {
        orders = orders.filter(o => o.id !== orderId);
        localStorage.setItem('orders', JSON.stringify(orders));
        loadOrdersTable();
        loadDashboardData();
        showAdminMessage('Order deleted successfully', 'success');
    }
}

// Analytics
function loadAnalytics() {
    loadPopularProducts();
    // In a real application, you would load charts here
}

function loadPopularProducts() {
    const container = document.getElementById('popular-products');
    
    // Calculate product popularity based on orders
    const productSales = {};
    orders.forEach(order => {
        order.items.forEach(item => {
            productSales[item.id] = (productSales[item.id] || 0) + item.quantity;
        });
    });
    
    // Sort products by sales
    const popularProducts = products
        .map(product => ({
            ...product,
            sales: productSales[product.id] || 0
        }))
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 5);
    
    if (popularProducts.length === 0) {
        container.innerHTML = '<p>No sales data available</p>';
        return;
    }
    
    container.innerHTML = popularProducts.map(product => `
        <div class="popular-product">
            <img src="${product.image}" alt="${product.name}">
            <div class="popular-product-info">
                <div class="popular-product-name">${product.name}</div>
                <div class="popular-product-sales">${product.sales} sold</div>
            </div>
        </div>
    `).join('');
}

// Settings
function loadSettings() {
    document.getElementById('store-name').value = adminSettings.storeName;
    document.getElementById('store-email').value = adminSettings.storeEmail;
    document.getElementById('store-phone').value = adminSettings.storePhone;
    document.getElementById('store-address').value = adminSettings.storeAddress;
}

// Event Listeners
function setupEventListeners() {
    // Add Product Form
    const addProductForm = document.getElementById('add-product-form');
    if (addProductForm) {
        addProductForm.addEventListener('submit', handleAddProduct);
    }
    
    // Edit Product Form
    const editProductForm = document.getElementById('edit-product-form');
    if (editProductForm) {
        editProductForm.addEventListener('submit', handleEditProduct);
    }
    
    // Store Settings Form
    const storeSettingsForm = document.getElementById('store-settings-form');
    if (storeSettingsForm) {
        storeSettingsForm.addEventListener('submit', handleStoreSettings);
    }
    
    // Payment Settings Form
    const paymentSettingsForm = document.getElementById('payment-settings-form');
    if (paymentSettingsForm) {
        paymentSettingsForm.addEventListener('submit', handlePaymentSettings);
    }
    
    // Modal close events
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });
}

// Form Handlers
function handleAddProduct(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const newProduct = {
        id: Math.max(...products.map(p => p.id), 0) + 1,
        name: formData.get('name') || document.getElementById('product-name').value,
        description: formData.get('description') || document.getElementById('product-description').value,
        price: parseFloat(document.getElementById('product-price').value),
        stock: parseInt(document.getElementById('product-stock').value),
        category: document.getElementById('product-category').value,
        image: document.getElementById('product-image').value
    };
    
    products.push(newProduct);
    saveProductsToStorage();
    loadProductsTable();
    closeModal('add-product-modal');
    e.target.reset();
    showAdminMessage('Product added successfully', 'success');
}

function handleEditProduct(e) {
    e.preventDefault();
    
    const productId = parseInt(document.getElementById('edit-product-id').value);
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) return;
    
    products[productIndex] = {
        ...products[productIndex],
        name: document.getElementById('edit-product-name').value,
        description: document.getElementById('edit-product-description').value,
        price: parseFloat(document.getElementById('edit-product-price').value),
        stock: parseInt(document.getElementById('edit-product-stock').value),
        category: document.getElementById('edit-product-category').value,
        image: document.getElementById('edit-product-image').value
    };
    
    saveProductsToStorage();
    loadProductsTable();
    closeModal('edit-product-modal');
    showAdminMessage('Product updated successfully', 'success');
}

function handleStoreSettings(e) {
    e.preventDefault();
    
    adminSettings = {
        storeName: document.getElementById('store-name').value,
        storeEmail: document.getElementById('store-email').value,
        storePhone: document.getElementById('store-phone').value,
        storeAddress: document.getElementById('store-address').value
    };
    
    localStorage.setItem('adminSettings', JSON.stringify(adminSettings));
    showAdminMessage('Store settings saved successfully', 'success');
}

function handlePaymentSettings(e) {
    e.preventDefault();
    
    const paymentSettings = {
        stripeKey: document.getElementById('stripe-key').value,
        paypalClientId: document.getElementById('paypal-client-id').value,
        cashOnDelivery: document.getElementById('cash-on-delivery').checked
    };
    
    localStorage.setItem('paymentSettings', JSON.stringify(paymentSettings));
    showAdminMessage('Payment settings saved successfully', 'success');
}

// Modal Functions
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Utility Functions
function updateElement(id, content) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = content;
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function showAdminMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.admin-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `admin-message ${type}`;
    messageDiv.textContent = message;
    
    // Add to page
    document.body.appendChild(messageDiv);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

function saveProductsToStorage() {
    // In a real application, this would save to a database
    localStorage.setItem('products', JSON.stringify(products));
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminAuthenticated');
        // In a real application, redirect to login page
        window.location.href = 'index.html';
    }
}

// Sample Orders Data (for demonstration)
function generateSampleOrders() {
    const sampleOrders = [
        {
            id: 1001,
            customerName: 'John Doe',
            customerEmail: 'john@example.com',
            date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
            total: 15.75,
            status: 'completed',
            items: [
                { id: 1, name: 'Coca Cola', quantity: 2, price: 1.50 },
                { id: 4, name: 'Potato Chips', quantity: 3, price: 1.75 },
                { id: 5, name: 'Chocolate Bar', quantity: 4, price: 2.00 }
            ]
        },
        {
            id: 1002,
            customerName: 'Jane Smith',
            customerEmail: 'jane@example.com',
            date: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
            total: 8.25,
            status: 'pending',
            items: [
                { id: 2, name: 'Bottled Water', quantity: 3, price: 1.00 },
                { id: 6, name: 'Mixed Nuts', quantity: 1, price: 3.50 },
                { id: 8, name: 'Cookies', quantity: 2, price: 1.25 }
            ]
        },
        {
            id: 1003,
            customerName: 'Mike Johnson',
            customerEmail: 'mike@example.com',
            date: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
            total: 12.50,
            status: 'completed',
            items: [
                { id: 3, name: 'Orange Juice', quantity: 2, price: 2.25 },
                { id: 7, name: 'Energy Bar', quantity: 3, price: 2.75 }
            ]
        }
    ];
    
    // Only add sample orders if none exist
    if (orders.length === 0) {
        orders = sampleOrders;
        localStorage.setItem('orders', JSON.stringify(orders));
    }
}

// Initialize sample data
generateSampleOrders();

// Export admin functions for potential use
window.AdminPanel = {
    showSection,
    showAddProductModal,
    editProduct,
    deleteProductConfirm,
    closeModal,
    logout
};