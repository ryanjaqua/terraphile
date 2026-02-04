# CAUDEX Codex (Terraphile)

A comprehensive cycad species database and collection management platform.

## Features

- 🌿 **Species Database**: 141+ cycad species across 10 genera
- 🗺️ **Interactive Globe**: SVG orthographic globe showing species distribution
- 📦 **Collection Management**: Track your personal plant collection with photos
- 👤 **User Authentication**: JWT-based auth with admin roles
- ✏️ **Admin Panel**: Manage species, users, and content
- 🖼️ **Hero Images**: Beautiful species showcase images
- 🤖 **AI Personality**: Fun collection analysis

## Tech Stack

- **Frontend**: React 18, Tailwind CSS, Vite
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Auth**: JWT (JSON Web Tokens)

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone & Install

```bash
git clone <your-repo>
cd terraphile
npm install
```

### 2. Environment Setup

```bash
cp .env.example .env
```

Edit `.env` with your settings:

```env
# MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/terraphile

# JWT Secret (generate a random string)
JWT_SECRET=your-super-secret-key-here

# Port
PORT=5000
```

### 3. Seed Database

```bash
npm run seed
```

This creates an admin user:
- Email: `admin@terraphile.com`
- Password: `admin123` (change this!)

### 4. Run Development

In two terminals:

```bash
# Terminal 1: Backend
npm run server:dev

# Terminal 2: Frontend
npm run dev
```

Visit `http://localhost:5173`

## Production Deployment

### Build

```bash
npm run build
```

### Deploy to Render/Railway

1. Push to GitHub
2. Connect repo to Render/Railway
3. Set environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
4. Build command: `npm install && npm run build`
5. Start command: `npm start`

### MongoDB Atlas Setup

1. Create free account at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a cluster (free tier available)
3. Create database user
4. Whitelist IP addresses (0.0.0.0/0 for all)
5. Get connection string and add to `.env`

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - List all users (admin)
- `PATCH /api/users/me` - Update profile
- `PATCH /api/users/:id/admin` - Set admin status

### Collection
- `GET /api/collection` - Get user's plants
- `POST /api/collection` - Add plant
- `PATCH /api/collection/:id` - Update plant
- `DELETE /api/collection/:id` - Delete plant
- `POST /api/collection/:id/photos` - Add photo
- `DELETE /api/collection/:id/photos/:photoId` - Delete photo

### Species
- `GET /api/species/edits` - Get all species edits
- `PATCH /api/species/edits/:id` - Update species (admin)
- `GET /api/species/custom` - Get custom species
- `POST /api/species/custom` - Add custom species (admin)

### Images
- `GET /api/images/heroes` - Get all hero images
- `POST /api/images/hero` - Add hero image (admin)
- `POST /api/images/gallery` - Add gallery image
- `DELETE /api/images/:id` - Delete image

## Project Structure

```
terraphile/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Plant.js
│   │   ├── SpeciesEdit.js
│   │   ├── SpeciesImage.js
│   │   └── CustomSpecies.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── collection.js
│   │   ├── species.js
│   │   └── images.js
│   ├── middleware/
│   │   └── auth.js
│   ├── index.js
│   └── seed.js
├── src/
│   ├── App.jsx
│   ├── api.js
│   ├── main.jsx
│   └── index.css
├── .env.example
├── package.json
└── vite.config.js
```

## License

MIT
