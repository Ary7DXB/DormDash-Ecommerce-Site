# DormDash

**Study Harder, Shop Smarter, Save More.**

DormDash is a full-stack e-commerce web application built for university students in Dubai. It combines a polished shopping experience with a GPA-based discount system that rewards academic performance, turning grades into real savings on stationery, gadgets, textbooks, and everyday essentials.

This project demonstrates end-to-end web development: a Node.js and Express backend with MySQL persistence, server-rendered Handlebars views, and a responsive client-side layer for catalog browsing, cart management, and interactive UI.

---

## Highlights

| Area | What it shows |
|------|----------------|
| **Full-stack architecture** | Express server, MySQL database, MVC-style routes and controllers, and a multi-page frontend |
| **User accounts** | Registration with bcrypt password hashing, duplicate email checks, and JWT-ready session management |
| **E-commerce flow** | Product discovery, detail pages, persistent cart, GPA discounts, and checkout |
| **Frontend craft** | Video hero sections, scroll animations, filtering, toast notifications, and responsive layouts |
| **Domain modeling** | Student profiles with GPA tracking tied directly to the discount engine |

---

## Features

### Shopping Experience
- **Product catalog** with category-based browsing (stationery, gadgets, books)
- **Advanced filtering** by search term, category, price range, and minimum rating
- **Product detail pages** with multi-image galleries, descriptions, ratings, and delivery estimates
- **Related product recommendations** based on shared categories
- **Featured products** on the homepage with direct navigation to detail views

### Cart and Checkout
- **Persistent shopping cart** with add, update quantity, and remove item flows
- **Live cart badge** that reflects item count across the site
- **GPA-based discount engine** that applies tiered savings at checkout:
  - 4.0 GPA: 30% off
  - 3.5 to 3.9: 20% off
  - 3.0 to 3.4: 10% off
- **Order summary** with subtotal calculations and discount application
- **Checkout confirmation** page with order details and shipping information

### User Management
- **Account registration** with first name, last name, address, GPA, email, and password
- **Secure password storage** using bcrypt hashing before database insertion
- **Login system** with JWT token generation and HTTP-only cookie sessions
- **Account dashboard** for viewing profile information

### Content and UX
- **Landing page** with background video, animated statistics, and scroll-triggered transitions
- **Our Mission** page outlining DormDash's student-first values
- **Contact form** with client-side validation and user feedback
- **Sticky navigation** and smooth scrolling across all pages
- **Toast notification system** for cart and discount actions

---

## Tech Stack

### Backend
| Technology | Role |
|------------|------|
| **Node.js** | Runtime environment |
| **Express.js** | Web server and routing |
| **MySQL** | Relational database for user accounts |
| **Handlebars (hbs)** | Server-side HTML templating |
| **bcryptjs** | Password hashing |
| **jsonwebtoken** | JWT-based authentication |
| **cookie-parser** | Secure session cookies |
| **dotenv** | Environment variable management |

### Frontend
| Technology | Role |
|------------|------|
| **HTML / CSS** | Page structure and custom styling |
| **JavaScript (ES6+)** | Interactive behavior and DOM manipulation |
| **jQuery** | Product catalog filtering and animations |
| **Font Awesome** | Iconography |
| **Bootstrap** | Form components on auth pages |

### Tooling
| Technology | Role |
|------------|------|
| **nodemon** | Development auto-reload |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client (Browser)                      │
│  Handlebars Views  ·  CSS  ·  JavaScript  ·  localStorage   │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP
┌──────────────────────────▼──────────────────────────────────┐
│                     Express.js Server                        │
│                                                              │
│   routes/pages.js  ──►  Server-rendered views (Handlebars)  │
│   routes/auth.js   ──►  controllers/auth.js  ──►  MySQL    │
│                                                              │
│   Static assets served from /public                          │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                     MySQL Database                           │
│                   accounts table                             │
└─────────────────────────────────────────────────────────────┘
```

The application follows a layered structure:

- **Routes** define URL endpoints and delegate to controllers or render views
- **Controllers** handle business logic, database queries, and authentication
- **Views** are Handlebars templates rendered server-side
- **Public assets** (CSS, JavaScript, images, videos) are served as static files
- **Client-side JavaScript** powers dynamic catalog rendering, cart state, and UI interactions

---

## Project Structure

```
DormDash-Ecommerce-Site/
├── Homepage.js              # Express app entry point and MySQL connection
├── package.json
├── DormDash-2.sql           # Database schema for user accounts
│
├── controllers/
│   └── auth.js              # Registration, login, and JWT logic
│
├── routes/
│   ├── pages.js             # Page routes (home, products, cart, etc.)
│   └── auth.js              # Authentication API routes
│
├── views/                   # Handlebars templates
│   ├── Homepage.hbs
│   ├── ProductHome.hbs
│   ├── product-details.hbs
│   ├── Cart.hbs
│   ├── Checkout.hbs
│   ├── Login.hbs
│   ├── Registration.hbs
│   ├── Account.hbs
│   ├── OurMission.hbs
│   └── ContactUs.hbs
│
└── public/
    ├── CSS/                 # Page-specific stylesheets
    ├── JavaScript/          # Client-side logic
    └── Images&Videos/       # Media assets
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [MySQL](https://www.mysql.com/) or MariaDB
- npm

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd DormDash-Ecommerce-Site
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up the database**

   Create a MySQL database and import the schema:

   ```bash
   mysql -u root -p < DormDash-2.sql
   ```

4. **Configure environment variables**

   Create a `.env` file in the project root:

   ```env
   DATABASE_HOST=localhost
   DATABASE_USER=your_mysql_user
   DATABASE_PASSWORD=your_mysql_password
   DATABASE=DormDash

   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=90d
   JWT_COOKIE_EXPIRES=90
   ```

5. **Start the development server**

   ```bash
   npm start
   ```

6. **Open the app**

   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## Pages and Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero video, featured products, and student discount info |
| `/ProductHome` | Full product catalog with search and filters |
| `/product-details?id=` | Individual product page with gallery and add-to-cart |
| `/Cart` | Shopping cart with GPA discount application |
| `/Checkout` | Order confirmation |
| `/Registration` | New user sign-up |
| `/Login` | User login |
| `/Account` | User profile dashboard |
| `/OurMission` | Company mission and values |
| `/ContactUs` | Contact form |

---

## What I Built

This project gave me hands-on experience across the full web development stack:

- **Designed and built** a multi-page e-commerce site from routing and database schema to polished UI
- **Implemented secure authentication** with password hashing, JWT tokens, and cookie-based sessions
- **Built a client-side cart system** with localStorage persistence, real-time quantity updates, and a tiered discount engine
- **Created dynamic product interfaces** with search, multi-criteria filtering, image galleries, and related product suggestions
- **Crafted interactive UI** using Intersection Observer APIs, CSS animations, video backgrounds, and responsive layouts
- **Structured the backend** with separation of concerns across routes, controllers, and views

---


