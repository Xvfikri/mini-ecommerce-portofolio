# 🛒 Mini E-Commerce Web Application

A sophisticated and modern full-stack e-commerce solution built with the latest web technologies. This project features a robust product management system, a seamless shopping experience, and an integrated payment gateway.

---

## 📸 Previews

### 📱 User Interface (Storefront)
<div align="center">
  <img src="public/SSAPP/image.png" alt="Storefront View" width="800px" style="border-radius: 10px; margin: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
</div>

### 🛠️ Admin Dashboard
The administrative portal provides a comprehensive overview of sales, inventory, and order management.

<div align="center">
  <img src="public/Admin/image.png" alt="Admin Dashboard" width="400px" style="border-radius: 10px; margin: 5px;">
  <img src="public/Admin/Chart.png" alt="Admin Statistics" width="400px" style="border-radius: 10px; margin: 5px;">
</div>

<div align="center">
  <img src="public/Admin/Orders.png" alt="Orders Management" width="400px" style="border-radius: 10px; margin: 5px;">
  <img src="public/Admin/ADdProduct.png" alt="Add Product" width="400px" style="border-radius: 10px; margin: 5px;">
</div>

<div align="center">
  <img src="public/Admin/EditProduct.png" alt="Edit Product" width="800px" style="border-radius: 10px; margin: 10px;">
</div>

---

## 🚀 Key Features

### 🛒 Shopping Experience
- **Dynamic Product Catalog**: Interactive product browsing with high-quality visual presentation.
- **Smart Shopping Cart**: Persistent cart state managed via Zustand, allowing users to manage items seamlessly.
- **Secure Checkout**: Fully integrated Stripe payment processing for a reliable and secure transaction experience.

### 🛡️ Administrative Power
- **Intuitive Dashboard**: Real-time visualization of store performance and key metrics.
- **Product Management**: Full CRUD operations for products with image support and inventory tracking.
- **Order Tracking**: Detailed view of all customer orders, statuses, and transaction details.

### 💻 Technical Excellence
- **Next.js 15 (App Router)**: Leverages the latest React features for optimal performance and SEO.
- **Prisma & SQLite**: Efficient data modeling and querying with a lightweight database for development.
- **Shadcn UI & Tailwind CSS**: A beautiful, responsive, and accessible UI system.
- **TanStack Query**: Declarative data fetching and caching for a smooth user experience.

---

## 🛠️ Tech Stack

- **Core**: [Next.js 15](https://nextjs.org/) (React 19 RC)
- **Database**: [Prisma ORM](https://www.prisma.io/) with SQLite
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Payments**: [Stripe](https://stripe.com/)
- **Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest)

---

## 🏁 Getting Started

### 1. Prerequisites
- Node.js 18+ installed
- NPM or PNPM

### 2. Installation
```bash
git clone <repository-url>
cd mini-ecommerce
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory and add your Stripe credentials:
```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_publishable_key
STRIPE_SECRET_KEY=your_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Database Initialization
```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Running the Application
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📂 Project Structure

- `app/` - Next.js App Router folders (pages, layouts, API routes).
- `components/` - Radix UI powered components and custom blocks.
- `lib/` - Shared utility functions and database client.
- `store/` - Zustand global state management.
- `prisma/` - Database schema definitions.
- `public/` - Static assets and project screenshots.

---

## 📝 License

This project is open-source and available under the MIT License.
