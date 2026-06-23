# Velvet Brew - Premium Cafe Website

A full-stack premium cafe website built with React, Node.js, Express, and MongoDB.

## Features

- **Premium UI/UX**: Elegant, modern design with warm coffee-inspired palette
- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Mobile-first approach
- **Authentication**: JWT-based auth system
- **Online Ordering**: Cart, checkout, and dummy payment
- **Table Reservations**: Date/time selection system
- **Event Management**: Browse and book events
- **Admin Dashboard**: Analytics and CRUD operations
- **Animations**: Smooth transitions and micro-interactions

## Tech Stack

### Frontend
- React 18
- Vite
- React Router DOM
- Tailwind CSS
- Framer Motion
- Lucide React
- Axios
- React Hot Toast

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcryptjs
- CORS

## Project Structure

```
velvet-brew/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   └── ui/
│   │   ├── contexts/
│   │   ├── lib/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   └── auth/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── seed.js
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd velvet-brew
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Set up environment variables

Create `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/velvet-brew
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

5. Start MongoDB

Make sure MongoDB is running on your system or use MongoDB Atlas.

6. Seed the database

```bash
cd backend
node seed.js
```

This will create:
- Admin user: `admin@velvetbrew.com` / `admin123`
- Demo user: `user@velvetbrew.com` / `user123`
- 30 menu items
- 5 events

7. Start the backend server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:5000`

8. Start the frontend development server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

### Customer Features

- Browse menu with categories and filters
- View product details with nutrition info
- Add items to cart
- Place orders with dummy payment
- Make table reservations
- Book event tickets
- View order history
- Manage profile

### Admin Features

- View dashboard analytics
- Manage menu items (CRUD)
- Manage orders
- Manage reservations
- Manage events
- View sales reports
- Manage users

## Pages

### Public Pages
- **Home**: Cinematic hero, featured items, testimonials, events
- **Menu**: Browse all menu items with filters
- **Product Detail**: Detailed view with reviews
- **Events**: Browse and book events
- **About**: Brand story, team, sustainability
- **Reservation**: Table booking system

### Auth Pages
- **Login**: User authentication
- **Register**: New user registration
- **Forgot Password**: Password reset

### Private Pages
- **Dashboard**: Customer dashboard with orders, reservations
- **Cart**: Shopping cart and checkout
- **Checkout**: Order placement with payment
- **Admin Dashboard**: Admin panel with analytics

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu/:id` - Get single item
- `POST /api/menu` - Create item (admin)
- `PUT /api/menu/:id` - Update item (admin)
- `DELETE /api/menu/:id` - Delete item (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get single order

### Reservations
- `POST /api/reservations` - Create reservation
- `GET /api/reservations/my-reservations` - Get user reservations
- `PUT /api/reservations/:id/cancel` - Cancel reservation

### Events
- `GET /api/events` - Get all events
- `GET /api/events/featured` - Get featured events
- `POST /api/events/:id/book` - Book event

### Admin
- `GET /api/admin/stats` - Get dashboard stats
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/reservations` - Get all reservations
- `GET /api/admin/events` - Get all events
- `GET /api/admin/sales` - Get sales reports

## Design System

### Colors
- **Espresso**: Deep coffee tones (#5b0b00 - #f5f0eb)
- **Cream**: Warm neutrals (#4d462f - #fdfbf7)
- **Caramel**: Rich browns (#3a2406 - #fdf8f3)
- **Gold**: Luxury accents (#564404 - #fdfcf4)

### Typography
- **Serif**: Playfair Display (headings)
- **Sans**: Inter (body text)

### Components
- Button, Card, Modal, Input, Select, Textarea
- Badge, Rating, Skeleton
- Navbar, Footer, Layout

## Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
```

Deploy the `dist` folder to your hosting platform.

### Backend (Render/Heroku)
Set environment variables and deploy the backend.

### Database (MongoDB Atlas)
Update `MONGODB_URI` in production environment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is for demonstration purposes.

## Support

For support, email hello@velvetbrew.com

---

Built with ☕ and passion by Velvet Brew Team
