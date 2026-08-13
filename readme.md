# AI News Aggregator

A modern personalized news aggregation web application built using React, Node.js, Express, and MySQL.
The platform allows users to explore real-time news, search articles, manage bookmarks and watchlists, and receive a personalized news experience based on their interests.

---

# Features

* User Authentication (Login & Registration)
* Personalized News Feed
* Explore Latest News
* Search News Articles
* Category-Based News Filtering
* Bookmark News Articles
* Watchlist Management
* Search History
* User Profile Page
* Dark Mode Support
* Responsive Design
* Protected Routes

---

# Tech Stack

## Frontend

* React.js
* Vite
* Bootstrap
* React Router DOM
* Axios

## Backend

* Node.js
* Express.js

## Database

* MySQL

## API

* NewsAPI

---

# Project Structure

```txt id="m4x8p2"
AI-News-Aggregator/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# Main Modules

## Authentication

Users can:

* Register account
* Login securely
* Access protected pages

---

## Home Page

Displays:

* Breaking News
* Personalized News based on user preferences

---

## Explore Page

Users can:

* Search news
* Filter by category
* View recent searches

---

## Bookmarks

Users can:

* Save articles
* Remove saved articles
* Clear all bookmarks

---

## Watchlist

Users can:

* Add favorite topics
* Delete topics
* Manage interests

---

## Profile Page

Displays:

* User information
* Preferences
* Bookmark statistics
* Watchlist statistics
* Dark mode access

---

# Database Tables

## users

Stores:

* user details
* email
* password
* preferences

---

## bookmarks

Stores saved news articles.

---

## watchlist

Stores user-selected topics.

---

## search_history

Stores recent searches.

---

# Installation

## Clone Repository

```bash id="p7v3k9"
git clone <repository-url>
```

---

# Backend Setup

```bash id="q8t4m1"
cd server
npm install
```

Create `.env` file:

```env id="r5m8q2"
PORT=5000
NEWS_API_KEY=your_newsapi_key
JWT_SECRET=your_secret_key
```

Start backend server:

```bash id="t1x7m4"
npm run dev
```

---

# Frontend Setup

```bash id="u9k3p6"
cd client
npm install
npm run dev
```

---

# API Routes

## Authentication

```txt id="w2m7x9"
POST /api/auth/register
POST /api/auth/login
```

---

## News

```txt id="x8t3m6"
GET /api/news
GET /api/news/category/:category
GET /api/news/search?q=keyword
```

---

## Bookmarks

```txt id="y3m7q4"
POST /api/bookmarks/add
GET /api/bookmarks/:userId
DELETE /api/bookmarks/delete/:id
DELETE /api/bookmarks/clear/:userId
```

---

## Watchlist

```txt id="z2m7q6"
POST /api/watchlist/add
GET /api/watchlist/:userId
DELETE /api/watchlist/delete/:id
DELETE /api/watchlist/clear/:userId
```

---

# Future Improvements

* Real-time notifications
* AI-based recommendations
* Multi-language support
* Advanced analytics
* Mobile application

---

# Author

Developed by Sohan Vasekar

---

# License

This project is for educational purposes.
