# AuraStyle

AuraStyle is a full-stack MERN e-commerce storefront designed around ethnic and bridal collections, smart shopping convenience, and role-based store management.

## Special Properties & Key Features
- **Occasion & Category Discovery:** Filter products by category, occasion, and search to find items for weddings, festivals, parties, and daily wear.
- **Nearby Delivery Hub ETAs:** Displays estimated delivery timelines based on nearby hub availability.
- **Advance / Installment Deposit Checkout:** Supports partial advance deposits on eligible items, tracking both the amount payable today and remaining balance.
- **Cart & Order Persistence:** Preserves cart selections and order history across sessions, with full backend persistence via MongoDB.
- **Admin Dashboard & Catalog CRUD:** Dedicated admin view to monitor orders, update order statuses (`Processing`, `Shipped`, `Delivered`, `Cancelled`), and add, edit, or delete products.

## Tech Stack
- **Frontend:** React, Vite, Bootstrap, CSS
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, Bcrypt

## Getting Started

### 1. Backend
```bash
cd backend
npm install
npm run dev:server
```
### 2. Frontend
```bash
npm install
npm run dev
```
