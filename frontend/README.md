# E-Commerce Frontend

A modern React frontend for the Django E-Commerce API built with Vite, Tailwind CSS, and React Router.

## Features

- **Product Catalog**: Browse products with search, filters, and sorting
- **Product Details**: View detailed product information and add to cart
- **Shopping Cart**: Manage cart items with quantity controls
- **Order Placement**: Place orders with real-time validation
- **Order History**: View past orders with status tracking
- **Responsive Design**: Works on desktop, tablet, and mobile

## Tech Stack

- React 18
- Vite (Build tool)
- React Router (Navigation)
- Tailwind CSS (Styling)
- Axios (HTTP client)
- Lucide React (Icons)

## Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── client.js          # API client with axios
│   ├── components/
│   │   ├── ErrorMessage.jsx   # Error display component
│   │   ├── Loading.jsx        # Loading spinner
│   │   └── Navbar.jsx         # Navigation bar
│   ├── context/
│   │   └── CartContext.jsx    # Shopping cart state management
│   ├── pages/
│   │   ├── Cart.jsx           # Shopping cart page
│   │   ├── OrderSuccess.jsx   # Order confirmation page
│   │   ├── Orders.jsx         # Order history page
│   │   ├── ProductDetail.jsx  # Single product view
│   │   └── ProductList.jsx    # Product catalog with filters
│   ├── App.jsx                # Main app component
│   ├── index.css              # Tailwind CSS styles
│   └── main.jsx               # App entry point
├── package.json
├── tailwind.config.js
├── vite.config.js
└── index.html
```

## API Integration

The frontend communicates with the Django backend at `http://localhost:8000`. 

CORS is configured in Django to allow requests from the frontend development server.

## Features in Detail

### Product Catalog
- Search products by name/description
- Filter by price range
- Sort by price, name, or date
- Pagination support
- Real-time stock indicators

### Shopping Cart
- Add products with quantity selection
- Update quantities inline
- Remove items
- Persistent during session
- Price calculations

### Order Placement
- Validates stock before ordering
- Shows loading state during submission
- Error handling with user-friendly messages
- Success confirmation with order details

### Order History
- Filter orders by status
- View order details
- Pagination for large order history

## Environment Variables

Create a `.env` file in the frontend directory for custom configuration:

```env
VITE_API_BASE_URL=http://localhost:8000
```

The default configuration works with the Django backend running on port 8000.
