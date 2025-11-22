# Ecart - E-Commerce Frontend

A modern, feature-rich e-commerce platform built with React and Vite, offering a seamless shopping experience for electronics and gadgets.

🌐 **Live Demo**: [https://ekart-store.vercel.app/](https://ekart-store.vercel.app/)

## ✨ Features

### 🛍️ Customer Features
- **Product Browsing**: Browse and search through a wide range of electronics
- **Product Details**: Detailed product pages with images, specifications, and reviews
- **Shopping Cart**: Add, remove, and manage items in your cart
- **User Authentication**: Secure signup, login, and email verification
- **Password Recovery**: Forgot password functionality with OTP verification
- **User Profile**: Manage personal information and view order history
- **Checkout Process**: Multi-step checkout with address management
- **Order Tracking**: View and track your orders
- **Payment Integration**: Razorpay payment gateway integration

### 🔐 Admin Features
- **Admin Dashboard**: Comprehensive dashboard with sales analytics
- **Product Management**: Add, edit, and delete products
- **Order Management**: View and manage customer orders
- **User Management**: View user information and order history
- **Sales Analytics**: Visual charts and reports using Recharts

### 🎨 UI/UX Features
- **Responsive Design**: Mobile-first, fully responsive layout
- **Dark Mode**: Theme switching with next-themes
- **Modern Components**: Built with Radix UI primitives
- **Smooth Animations**: Enhanced user experience with transitions
- **Image Zoom**: Product image zoom functionality
- **Carousel**: Product image carousel with react-slick
- **Toast Notifications**: User feedback with Sonner

## 🚀 Tech Stack

### Core
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router DOM v7** - Client-side routing

### State Management
- **Redux Toolkit** - State management
- **React Redux** - React bindings for Redux
- **Redux Persist** - Persist and rehydrate Redux store

### UI Components
- **Radix UI** - Accessible component primitives
- **Tailwind CSS v4** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **React Icons** - Additional icon sets
- **Class Variance Authority** - Component variants
- **Tailwind Merge** - Merge Tailwind classes

### Forms & Validation
- **Formik** - Form management
- **Yup** - Schema validation

### Additional Libraries
- **Axios** - HTTP client
- **Recharts** - Charts and data visualization
- **React Slick** - Carousel component
- **React Medium Image Zoom** - Image zoom functionality
- **Sonner** - Toast notifications
- **Next Themes** - Theme management

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality |

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images, fonts, etc.
│   ├── components/     # Reusable UI components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility libraries
│   ├── pages/          # Page components
│   │   ├── Admin/      # Admin-specific pages
│   │   └── ...         # Customer pages
│   ├── redux/          # Redux store and slices
│   ├── utils/          # Helper functions
│   ├── App.jsx         # Main app component with routing
│   ├── main.jsx        # Application entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── components.json     # Shadcn UI configuration
├── jsconfig.json       # JavaScript configuration
└── package.json        # Dependencies and scripts
```

## 🔑 Key Routes

### Public Routes
- `/` - Home page
- `/products` - Product listing
- `/products/:id` - Product details
- `/signup` - User registration
- `/login` - User login
- `/forgot-password` - Password recovery
- `/terms` - Terms and conditions
- `/refund` - Refund policy
- `/shipping` - Shipping policy
- `/contact-us` - Contact page

### Protected Routes (Require Authentication)
- `/profile/:userId` - User profile
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/orders` - Order history
- `/order-success` - Order confirmation

### Admin Routes (Require Admin Role)
- `/dashboard` - Admin dashboard
- `/dashboard/sales` - Sales analytics
- `/dashboard/add-product` - Add new product
- `/dashboard/products` - Manage products
- `/dashboard/orders` - Manage orders
- `/dashboard/users` - Manage users
- `/dashboard/users/:id` - User details

## 🎨 Styling

This project uses **Tailwind CSS v4** with custom configurations:
- Utility-first approach for rapid development
- Custom color schemes and design tokens
- Responsive breakpoints for all screen sizes
- Dark mode support

## 🔌 API Integration

The frontend communicates with a backend API using Axios. Configure the API base URL in your environment variables or configuration file.

## 🌐 Deployment

The application is deployed on **Vercel** with automatic deployments from the main branch.

**Live URL**: [https://ekart-store.vercel.app/](https://ekart-store.vercel.app/)

### Deploy Your Own

1. Fork this repository
2. Import to Vercel
3. Configure environment variables (if any)
4. Deploy!

## 🔐 Environment Variables

Create a `.env` file in the root directory (if needed):

```env
VITE_API_BASE_URL=your_api_url_here
VITE_RAZORPAY_KEY=your_razorpay_key_here
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- **Ecart Team**

## 🙏 Acknowledgments

- Radix UI for accessible components
- Tailwind CSS for the styling framework
- Vercel for hosting
- All open-source contributors

---

**Built with ❤️ using React and Vite**
