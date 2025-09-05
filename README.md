# Bluepeack Shop - Community Center Tuckshop Website

A complete e-commerce website for your community center tuckshop with full admin panel and payment processing capabilities.

## Features

### Customer Features
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Product Catalog**: Browse products by categories (Beverages, Snacks, Healthy, Treats)
- **Shopping Cart**: Add/remove items, adjust quantities, view total
- **Checkout System**: Integrated payment processing (ready for Stripe integration)
- **Contact Form**: Easy communication with the tuckshop
- **Search Functionality**: Find products quickly
- **Product Filtering**: Filter by categories

### Admin Features
- **Dashboard**: Overview of sales, orders, and inventory
- **Product Management**: Add, edit, delete products with images
- **Order Management**: View and manage customer orders
- **Analytics**: Popular products and sales data
- **Settings**: Store information and payment configuration
- **Inventory Tracking**: Low stock alerts
- **Responsive Admin Panel**: Manage from any device

## File Structure

```
bluepeack-shop/
├── index.html          # Main customer-facing website
├── admin.html          # Admin panel
├── styles.css          # Main website styles
├── admin-styles.css    # Admin panel styles
├── script.js           # Main website functionality
├── admin-script.js     # Admin panel functionality
└── README.md           # This file
```

## Setup Instructions

### 1. Basic Setup
1. Download all files to your web server directory
2. Open `index.html` in a web browser to view the customer site
3. Open `admin.html` to access the admin panel

### 2. Customization

#### Store Information
Edit the following in `index.html`:
- Store name and tagline in the header
- Contact information in the contact section
- Store hours and address

#### Products
Products are currently stored in `script.js`. To modify:
1. Open `script.js`
2. Find the `sampleProducts` array
3. Add/edit/remove products as needed

#### Styling
- Modify `styles.css` for customer site appearance
- Modify `admin-styles.css` for admin panel appearance
- Colors, fonts, and layout can be customized

### 3. Payment Integration

#### Stripe Integration (Recommended)
1. Sign up for a Stripe account at https://stripe.com
2. Get your publishable key
3. In `admin.html`, go to Settings and enter your Stripe key
4. Modify the checkout function in `script.js` to use real Stripe processing

#### PayPal Integration
1. Sign up for PayPal Developer account
2. Get your Client ID
3. Enter in admin settings
4. Implement PayPal SDK in the checkout process

### 4. Database Integration (For Production)

Currently, data is stored in localStorage. For production:

1. **Backend Setup**: Create a backend API (Node.js, PHP, Python, etc.)
2. **Database**: Set up MySQL, PostgreSQL, or MongoDB
3. **API Endpoints**: Create endpoints for:
   - Products CRUD operations
   - Order management
   - User authentication
   - Payment processing

4. **Modify JavaScript**: Update the following functions to use API calls:
   - `loadProducts()`
   - `addToCart()`
   - `checkout()`
   - All admin functions

### 5. Security Considerations

For production deployment:
- Implement proper user authentication
- Use HTTPS for all transactions
- Validate all inputs server-side
- Implement rate limiting
- Use environment variables for API keys
- Regular security updates

## Usage Guide

### Customer Site
1. **Browse Products**: Use category filters or scroll through all products
2. **Add to Cart**: Select quantity and click "Add to Cart"
3. **View Cart**: Click the cart icon in the header
4. **Checkout**: Click checkout and follow payment process
5. **Contact**: Use the contact form for inquiries

### Admin Panel
1. **Access**: Open `admin.html` in your browser
2. **Dashboard**: View sales overview and recent activity
3. **Products**: Add, edit, or delete products
4. **Orders**: View and manage customer orders
5. **Analytics**: See popular products and sales data
6. **Settings**: Configure store and payment information

## Customization Examples

### Adding New Product Categories
1. Update the category filter in `index.html`
2. Add the new category to the product form in `admin.html`
3. Update the `filterProducts()` function in `script.js`

### Changing Color Scheme
1. Open `styles.css`
2. Find the CSS custom properties (variables) at the top
3. Modify colors as desired
4. The design will automatically update

### Adding New Features
- **Wishlist**: Add heart icons to products
- **Reviews**: Add rating system
- **Coupons**: Implement discount codes
- **Loyalty Program**: Add points system
- **Email Notifications**: Send order confirmations

## Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Performance Optimization
- Images are loaded from external CDN (Unsplash)
- CSS and JavaScript are minified for production
- Responsive images for different screen sizes
- Lazy loading for better performance

## Troubleshooting

### Common Issues
1. **Products not loading**: Check browser console for JavaScript errors
2. **Cart not working**: Ensure localStorage is enabled
3. **Admin panel not accessible**: Check if running on a web server
4. **Images not showing**: Check image URLs in product data

### Support
For technical support or customization requests:
- Email: info@bluepeackshop.com
- Check browser console for error messages
- Ensure all files are uploaded correctly

## License
This project is open source and available under the MIT License.

## Credits
- Icons: Font Awesome
- Images: Unsplash
- Fonts: System fonts for better performance

---

**Ready to launch your community tuckshop online!** 🚀

For advanced features or custom development, consider hiring a web developer to implement backend functionality and payment processing.