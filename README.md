
Restaurant Admin Dashboard

A full-stack MERN application built for the Eatoes Intern Technical Assessment.
This dashboard enables restaurant owners to manage menus, track availability, and monitor customer orders through a modern admin interface.

✨ Features

CRUD operations for menu items

Real-time availability toggle (inventory control)

Order management with status updates

Search with debouncing for better performance

Analytics endpoint for top-selling items

Responsive UI built with modern React patterns

🛠️ Tech Stack

Frontend: React (Vite), Tailwind CSS, Axios

Backend: Node.js, Express.js, MongoDB, Mongoose

Deployment Ready: Render (Backend), Netlify (Frontend)

⚙️ Backend Setup
cd server
npm install
cp .env.example .env   # update MONGODB_URI
npm run seed           # populate sample data
npm run dev

📍 API runs at: http://localhost:5000

💻 Frontend Setup
cd frontend
npm install
npm run dev

📍 App runs at: http://localhost:5173

Create a .env file in frontend:

VITE_API_URL=http://localhost:5000
📁 Project Structure (Simplified)
root/
├── server/     # Express + MongoDB API
└── frontend/   # React Admin Dashboard (Vite)
🚀 Notes

Ensure CORS is enabled in the backend for frontend communication

MongoDB Atlas free tier is sufficient for this project

Designed following real-world admin dashboard practices
