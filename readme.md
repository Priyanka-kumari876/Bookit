# BookIt – Travel Experience Booking Website

**BookIt** is a full-stack travel booking platform where users can explore, view details, and book unique travel experiences such as treks, heritage walks, and cruises.  
The frontend is built with **React + Vite + Tailwind CSS**, while the backend uses **Node.js, Express, and MongoDB (Mongoose)**.  
It’s fully responsive, modern, and scalable for future feature additions.

---

## Features

### User Side

- Browse and explore curated travel experiences
- View detailed descriptions, images, and prices
- Select preferred dates and book instantly
- Apply promo codes for discounts
- See real-time booking confirmation or failure messages

### Admin Side (Backend)

- Add and manage travel experiences
- Remove outdated listings
- Automatically seed 3 sample dummy experiences if MongoDB is empty
- Handles all data securely with **Mongoose models**

---

## Folder Structure

Booking/
├── backend/ # Node.js + Express server
│ ├── models/ # MongoDB models (Experience, Booking, Promo)
│ ├── routes/ # API routes
│ ├── index.js # Main server entry point
│ └── .env # Environment variables (MongoDB URI)
│
└── frontend/ # React + Vite + Tailwind frontend
├── src/
│ ├── pages/ # Home, Details, Checkout, Result pages
│ ├── components/ # Reusable UI components
│ ├── api.js # API helper for backend communication
│ └── App.jsx # Routing setup
│
├── tailwind.config.js # Tailwind configuration file
└── postcss.config.js # PostCSS setup for Tailwind

---

## Tech Stack

| Part            | Technology                                   |
| --------------- | -------------------------------------------- |
| **Frontend**    | React (Vite), Tailwind CSS, React Router     |
| **Backend**     | Node.js, Express.js                          |
| **Database**    | MongoDB (Mongoose)                           |
| **Styling**     | Tailwind CSS (Utility-first CSS framework)   |
| **Environment** | `.env` for configuration (MongoDB URI, PORT) |

---

## Environment Variables

Create a `.env` file inside your **backend** folder and add:

```bash
PORT=5000
MONGODB_URI=mongodb+srv://<your-username>:<your-password>@cluster0.mongodb.net/bookit

 How to Run the Project
 Clone the Repository
git clone <repository-url>
cd Booking

Setup Backend
cd backend
npm install
npm run dev

 Setup Frontend
cd ../frontend
npm install
npm run dev

```
