# Goods - Premium Products Platform

A modern e-commerce platform built with Next.js 15, featuring a sleek design, authentication, and product management capabilities.

## Features

- 🎨 Modern UI with glass-morphism design
- 🌓 Dark mode support
- 🔐 Authentication with NextAuth.js
- 📱 Fully responsive design
- ⚡ Server-side rendering
- 🔍 Product browsing and management
- 🎯 Protected dashboard routes

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Authentication:** NextAuth.js
- **Styling:** Tailwind CSS
- **Fonts:** 
  - Plus Jakarta Sans (Body)
  - Outfit (Headings)
- **State Management:** React Server Components
- **API:** Next.js Route Handlers

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd goods-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
AUTH_URL=http://localhost:3000
AUTH_SECRET=your_auth_secret # Generate with: openssl rand -base64 32
```

4. Start the development server:
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## Project Structure

```
goods-app/
├── src/
│   ├── app/                 # App router pages
│   ├── components/         # Reusable components
│   ├── lib/               # Utilities and helpers
│   └── types/             # TypeScript types
├── public/                # Static assets
└── tailwind.config.js    # Tailwind configuration
```

## Key Features

### Public Pages
- **Landing Page:** Showcases featured products with a modern hero section
- **Products Page:** Browse all available products
- **Product Details:** View detailed information about each product

### Protected Features
- **Dashboard:** Manage products (requires authentication)
- **Add Product:** Create new product listings
- **User Authentication:** Secure login with Google

### UI/UX Features
- Responsive design for all screen sizes
- Modern glass-morphism design
- Smooth animations and transitions
- Dark mode support
- Loading states and toast notifications

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.