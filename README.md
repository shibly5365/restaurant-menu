# 🍽 DeepNetSoft Restaurant Menu App

A full-stack restaurant menu management application built with **React + TypeScript** (frontend), **Express + TypeScript** (backend), **MongoDB** via **Prisma ORM**.

## ✨ Features

- **Dynamic Menu Management** — Create, edit, delete menus (e.g. Food, Drinks, Brunch)
- **Menu Items** — Add unlimited items per menu with name, description, and price
- **Nested Menus (Hierarchy)** — Unlimited depth sub-menu support with tree UI
- **Mobile Responsive** — Works on all screen sizes
- **Dark Restaurant Theme** — Matches the provided Figma design exactly
- **Real-time Updates** — UI updates instantly after any change
- **TypeScript throughout** — Full type safety on both frontend and backend
- **Prisma ORM** — Type-safe database access with MongoDB

## 🛠 Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, TypeScript, Vite          |
| Backend   | Express.js, TypeScript, Node.js     |
| Database  | MongoDB (via Prisma ORM)            |
| Styling   | Plain CSS (no Tailwind dependency)  |
| Fonts     | Cinzel + Raleway (Google Fonts)     |

## 📁 Project Structure

```
restaurant-menu/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma          # DB schema (Menu + MenuItem)
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── menu.controller.ts
│   │   │   └── menuItem.controller.ts
│   │   ├── routes/
│   │   │   ├── menu.routes.ts
│   │   │   └── menuItem.routes.ts
│   │   ├── lib/
│   │   │   └── prisma.ts          # Prisma client singleton
│   │   └── index.ts               # Express server entry
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── index.ts           # Axios API service layer
│   │   ├── components/
│   │   │   ├── Navbar.tsx / .css
│   │   │   ├── Footer.tsx / .css
│   │   │   ├── MenuModal.tsx      # Create/Edit menu modal
│   │   │   ├── MenuItemModal.tsx  # Create/Edit item modal
│   │   │   ├── MenuItemCard.tsx / .css
│   │   │   └── MenuTree.tsx / .css # Nested sidebar tree
│   │   ├── pages/
│   │   │   ├── HomePage.tsx / .css
│   │   │   └── MenuPage.tsx / .css # Main menu management page
│   │   ├── types/
│   │   │   └── index.ts           # TypeScript interfaces
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.ts
│   └── Dockerfile
│
├── docker-compose.yml
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works fine) **or** local MongoDB
- npm or yarn

---

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd restaurant-menu
```

---

### 2. Set up the Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env` and add your MongoDB connection string:
```env
DATABASE_URL="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/restaurant_menu?retryWrites=true&w=majority"
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

Install dependencies and set up Prisma:
```bash
npm install
npx prisma generate
```

> **Note:** With MongoDB, Prisma doesn't run migrations — it uses `prisma generate` to create the client. Your collections are created automatically on first write.

Start the backend:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

---

### 3. Set up the Frontend

```bash
cd ../frontend
cp .env.example .env
```

Edit `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Install dependencies and start:
```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000`

---

## 🐳 Docker Deployment

```bash
# Copy and configure environment
cp .env.example .env  # edit with your values

# Build and run everything
docker-compose up --build
```

---

## 📡 API Endpoints

### Menus
| Method | Endpoint              | Description                      |
|--------|-----------------------|----------------------------------|
| GET    | /api/menus            | Get all top-level menus (nested) |
| GET    | /api/menus/flat       | Get all menus as flat list       |
| GET    | /api/menus/:id        | Get single menu by ID            |
| POST   | /api/menus            | Create a new menu                |
| PUT    | /api/menus/:id        | Update a menu                    |
| DELETE | /api/menus/:id        | Delete a menu                    |

### Menu Items
| Method | Endpoint                       | Description              |
|--------|--------------------------------|--------------------------|
| GET    | /api/menu-items/menu/:menuId   | Get items for a menu     |
| GET    | /api/menu-items/:id            | Get single item          |
| POST   | /api/menu-items                | Create a menu item       |
| PUT    | /api/menu-items/:id            | Update a menu item       |
| DELETE | /api/menu-items/:id            | Delete a menu item       |

### Request Body Examples

**Create Menu:**
```json
{
  "name": "Drinks",
  "description": "Our selection of beverages",
  "parentId": null
}
```

**Create Menu Item:**
```json
{
  "name": "Fire Cracker Salmon",
  "description": "Broiled Cajun salmon bites topped with bang bang sauce",
  "price": 16,
  "menuId": "<menu-id>"
}
```

---

## 🌐 Deployment

### Recommended free hosting:
- **Backend:** [Railway](https://railway.app) or [Render](https://render.com)
- **Frontend:** [Vercel](https://vercel.com) or [Netlify](https://netlify.com)
- **Database:** [MongoDB Atlas](https://www.mongodb.com/atlas) (free M0 cluster)

### Render (Backend) Setup:
1. Connect GitHub repo
2. Set build command: `cd backend && npm install && npm run prisma:generate && npm run build`
3. Set start command: `cd backend && npm start`
4. Add environment variables from `.env`

### Vercel (Frontend) Setup:
1. Connect GitHub repo
2. Set root directory to `frontend`
3. Add `VITE_API_URL=https://your-backend.render.com/api`

---

## 🎨 Design Notes

The UI closely follows the provided Figma design:
- Dark theme with `#0a0a0a` base background
- Gold accent color `#c9a84c` for interactive elements
- **Cinzel** serif font for headings (restaurant feel)
- **Raleway** sans-serif for body text
- Menu tabs at top matching the Food / Drinks / Brunch switcher
- Dotted price formatting (e.g. `FIRE CRACKER SALMON...........$16`)
- Opening hours section matching Figma layout
- Full footer with contact info and social links

---

## 📝 Notes

- Deleting a menu also cascades and deletes all its items (Prisma `onDelete: Cascade`)
- Nested menus support unlimited depth — the UI tree collapses/expands
- The flat menus endpoint is used to populate the "parent menu" dropdown in the create form
