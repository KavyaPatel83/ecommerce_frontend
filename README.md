# ShopKart E-Commerce Frontend

Modern, responsive frontend for ShopKart e-commerce platform built with vanilla JavaScript, HTML5, and CSS3.

## Features

- Responsive product catalog with filtering
- User authentication (login/register)
- Shopping cart management
- Checkout process
- Order tracking
- User profile management
- Admin dashboard for analytics
- Search functionality

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Responsive styling with Flexbox
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **Chart.js** - Dashboard analytics visualization

## File Structure

```
public/
├── index.html           # Home page with product listing
├── login.html           # Login page
├── register.html        # Registration page
├── cart.html            # Shopping cart
├── checkout.html        # Order checkout
├── product.html         # Product details
├── orders.html          # Order history
├── order.html           # Order details
├── profile.html         # User profile
├── css/
│   └── store.css        # Main stylesheet
├── js/
│   ├── api.js           # API client utilities
│   └── nav.js           # Navigation and dropdown functionality
└── admin/
    ├── index.html       # Admin dashboard
    └── js/
        └── dashboard.js # Dashboard logic
```

## Setup

1. Clone the repository
2. Serve the files using a web server (the backend serves this as static files)
3. Ensure backend API is running on `http://localhost:3000`

## Usage

The frontend communicates with the backend API for:
- User authentication
- Product data
- Cart operations
- Order management
- Admin analytics

All requests are made to the backend API using `fetch()`.

## Styling

- **Primary Color**: #172337 (Dark blue)
- **Secondary Color**: #1f8ac5 (Bright blue)
- **Accent Color**: #f1641e (Orange)
- **Typography**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
