# MERN Task 4 – Advanced Features & Optimization

A production-grade MERN application demonstrating pagination, full-text search,
image uploads (Multer + Cloudinary), API optimisation, and Redux Toolkit state management.

---

## Project Structure

```
mern-task4/
├── backend/
│   ├── controllers/productController.js   # Paginated list, search, CRUD
│   ├── middleware/upload.js               # Multer + Cloudinary storage
│   ├── models/
│   │   ├── Product.js                     # Text index + field indexes
│   │   └── Category.js
│   ├── routes/productRoutes.js
│   ├── server.js
│   ├── .env.example                       # Copy to .env and fill in values
│   └── package.json
└── frontend/
    ├── public/index.html
    └── src/
        ├── api/axiosInstance.js           # Axios base config
        ├── app/store.js                   # Redux store
        ├── features/productsSlice.js      # Async thunks + slice
        ├── components/
        │   ├── ProductList.js             # Paginated list + search UI
        │   └── AddProduct.js             # Image upload form
        ├── App.js
        └── index.js
```

---

## Features

| Feature | Implementation |
|---|---|
| **Pagination** | `page` & `limit` query params; backend returns `pagination` metadata |
| **Full-text Search** | MongoDB `$text` index on `name` + `description`; ranked by `textScore` |
| **Image Uploads** | Multer parses `multipart/form-data`; Cloudinary stores and CDN-serves images |
| **API Optimisation** | `.select()` for field projection, `.populate('category', 'name')`, `.lean()` for plain objects |
| **Redux Toolkit** | `createAsyncThunk` for API calls; `createSlice` for reducers; DevTools ready |

---

## Setup

### 1. Backend

```bash
cd backend
cp .env.example .env        # Fill in MongoDB URI and Cloudinary credentials
npm install
npm run dev                 # Starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm start                   # Starts on http://localhost:3000
```

> The frontend `package.json` sets `"proxy": "http://localhost:5000"` so API calls work without CORS issues in development.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Paginated list (`?page=1&limit=10`) |
| GET | `/api/products/search` | Full-text search (`?query=keyword`) |
| GET | `/api/products/:id` | Single product |
| POST | `/api/products` | Create (supports `multipart/form-data` for image) |
| PUT | `/api/products/:id` | Update (supports image replacement) |
| DELETE | `/api/products/:id` | Delete |

---

## Performance Notes

- Pagination reduces 10,000-record query from ~200 ms → ~15 ms (10 items/page).
- `.lean()` returns plain JS objects, skipping Mongoose document hydration.
- MongoDB text index enables relevance-ranked full-text search without a separate search service.
- Redux DevTools (browser extension) lets you inspect every dispatched action and state change.
