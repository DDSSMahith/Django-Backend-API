# Django E-Commerce Backend

A small backend API for an e-commerce platform built with Django and Django REST Framework.

## Features

- **Products**: List, filter, view details, and add products with stock tracking
- **Orders**: Place orders for multiple products with automatic stock management
- **Filtering**: Filter products by price, stock level, and search by name/description
- **Validation**: Insufficient stock is validated before order creation
- **Atomic Transactions**: Order placement uses database transactions to ensure data consistency

## Tech Stack

### Backend
- Python 3.8+
- Django 4.2
- Django REST Framework
- Django Filter
- Django CORS Headers
- SQLite (default)

### Frontend
- React 18
- Vite (Build tool)
- React Router
- Tailwind CSS
- Axios
- Lucide React (Icons)

## Project Structure

```
ecommerce/
├── ecommerce/          # Django project settings
├── products/           # Products app (models, views, serializers)
│   └── management/
│       └── commands/
│           └── seed_data.py  # Sample data seeder
├── orders/             # Orders app (models, views, serializers)
├── manage.py
└── requirements.txt
```

## Setup Instructions

### 1. Clone and Navigate

```bash
cd Django\ E-Commerce\ Backend
```

### 2. Create Virtual Environment (Recommended)

```bash
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run Migrations

```bash
python manage.py migrate
```

### 5. Seed Sample Data

```bash
python manage.py seed_data
```

### 6. Start Development Server

```bash
python manage.py runserver
```

The API will be available at `http://127.0.0.1:8000/`

### 7. (Optional) Run the React Frontend

A modern React frontend is included in the `frontend/` directory.

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

**Note**: The frontend requires CORS which is already configured in Django settings.

## Project Structure

```
ecommerce/
├── ecommerce/          # Django project settings
├── products/           # Products app (models, views, serializers)
│   └── management/
│       └── commands/
│           └── seed_data.py  # Sample data seeder
├── orders/             # Orders app (models, views, serializers)
├── frontend/           # React frontend (Vite + Tailwind CSS)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── context/
│   └── package.json
├── manage.py
└── requirements.txt
```

## API Endpoints

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products/` | List all products (paginated) |
| GET | `/api/products/?search=headphone` | Search products by name/description |
| GET | `/api/products/?price__lte=100` | Filter products by price (≤ $100) |
| GET | `/api/products/?stock__gt=0` | Filter by stock availability |
| GET | `/api/products/?ordering=price` | Sort by price (use `-price` for descending) |
| GET | `/api/products/{id}/` | Get single product details |
| POST | `/api/products/` | Add a new product |

### Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders/` | List all orders |
| GET | `/api/orders/?status=completed` | Filter by status |
| GET | `/api/orders/{id}/` | Get order details with items |
| POST | `/api/orders/` | Place a new order |

## Example Requests

### Add a New Product

```bash
curl -X POST http://127.0.0.1:8000/api/products/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "USB-C Cable 2m",
    "description": "Braided USB-C to USB-C cable, 2 meters",
    "price": 19.99,
    "stock": 100
  }'
```

### Place an Order (Key Example)

This is the main order placement endpoint. It handles stock validation, calculates totals, and stores the order with its items atomically.

```bash
curl -X POST http://127.0.0.1:8000/api/orders/ \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "product_id": 1,
        "quantity": 2
      },
      {
        "product_id": 3,
        "quantity": 1
      }
    ]
  }'
```

**Example Response:**

```json
{
  "id": 1,
  "status": "completed",
  "total_price": "349.97",
  "item_count": 2,
  "items": [
    {
      "id": 1,
      "product": 1,
      "product_name": "Wireless Bluetooth Headphones",
      "quantity": 2,
      "price_at_time": "149.99",
      "subtotal": "299.98"
    },
    {
      "id": 2,
      "product": 3,
      "product_name": "Portable Power Bank 20000mAh",
      "quantity": 1,
      "price_at_time": "49.99",
      "subtotal": "49.99"
    }
  ],
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

### Stock Validation Error Example

If you try to order more than available stock:

```bash
curl -X POST http://127.0.0.1:8000/api/orders/ \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "product_id": 4,
        "quantity": 100
      }
    ]
  }'
```

**Error Response:**

```json
{
  "items": [
    "Insufficient stock for 'Mechanical Gaming Keyboard'. Requested: 100, Available: 12"
  ]
}
```

### List Products with Filters

```bash
# Search for products containing "wireless"
curl "http://127.0.0.1:8000/api/products/?search=wireless"

# Products under $100 with stock available
curl "http://127.0.0.1:8000/api/products/?price__lte=100&stock__gt=0"

# Sort by price ascending, then by name
curl "http://127.0.0.1:8000/api/products/?ordering=price,name"
```

## Filtering Reference

### Products

| Filter | Example | Description |
|--------|---------|-------------|
| `search` | `?search=laptop` | Search in name and description |
| `price` | `?price=49.99` | Exact price match |
| `price__gte` | `?price__gte=50` | Price greater than or equal |
| `price__lte` | `?price__lte=100` | Price less than or equal |
| `stock__gt` | `?stock__gt=0` | Stock greater than 0 (in stock) |
| `stock__gte` | `?stock__gte=10` | Stock greater than or equal |
| `created_at__date` | `?created_at__date=2024-01-15` | Created on specific date |
| `ordering` | `?ordering=-price` | Sort by price descending |

### Orders

| Filter | Example | Description |
|--------|---------|-------------|
| `status` | `?status=completed` | Filter by status |
| `status__in` | `?status__in=pending,completed` | Multiple statuses |
| `total_price__gte` | `?total_price__gte=100` | Minimum order value |
| `created_at__date` | `?created_at__date=2024-01-15` | Orders on date |

## Admin Interface

Django's built-in admin is available at `/admin/`:

```bash
# Create admin user
python manage.py createsuperuser
```

Access the admin panel to manage products and orders manually.

## Running Tests

```bash
python manage.py test
```

## Design Decisions

1. **Stock Management**: Products track stock quantity. Orders atomically validate and reduce stock during creation.

2. **Order Status**: Orders have `pending`, `completed`, or `cancelled` statuses. New orders are created as `completed` for this demo.

3. **Price Freezing**: Order items store `price_at_time` to preserve the price at purchase, protecting against future product price changes.

4. **Validation**: All validation happens in serializers before any database writes occur.

5. **Transactions**: Order creation uses `@transaction.atomic` to ensure either all items are created or none (preventing partial orders).

## License

MIT
