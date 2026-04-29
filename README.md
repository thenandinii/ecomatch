# 🌿 EcoMatch — Sustainable Living Platform

![EcoMatch Banner](https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=60)

> An AI-powered full-stack web platform that helps users discover eco-friendly products, calculate their carbon footprint, find sustainable businesses, and join community sustainability challenges.

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-22-green?logo=nodedotjs)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)](https://mongodb.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)

---

## 🌍 What is EcoMatch?

EcoMatch is a sustainability-focused full-stack web application designed to empower individuals to make more eco-conscious decisions in their daily lives. Whether you want to track your carbon emissions, discover local green businesses, or join community challenges — EcoMatch has you covered.

---

## ✨ Features

### 🔐 Authentication
- Secure user registration and login
- JWT-based token authentication
- Password hashing with bcrypt
- Persistent sessions via localStorage

### 🌱 Carbon Footprint Calculator
- Track activities across Transport, Energy, Food & Shopping
- Real-time CO₂ calculation with science-based emission factors
- Visual history of all logged activities
- Trees needed to offset your footprint
- Data saved to MongoDB per user

### 🏪 Sustainable Business Directory
- Browse verified eco-conscious local businesses
- Filter by category: Food, Fashion, Home & Garden, Services
- Search by business name
- Real-time data from MongoDB backend

### 🌍 Community Dashboard
- Join sustainability challenges
- Track community progress
- Earn eco points and badges

### 📊 Sustainability Quiz
- Assess your current sustainability level
- Get personalized recommendations
- Learn about your environmental impact

### 🤖 Resume Analyzer
- AI-powered resume analysis
- Eco-job matching and recommendations

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT, bcrypt |
| Icons | Lucide React |
| Routing | React Router DOM |

---

## 📁 Project Structure
ecomatch/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── context/
│   │   └── AuthContext.tsx  # Global auth state
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── CarbonCalculator.tsx
│   │   ├── BusinessDirectory.tsx
│   │   ├── CommunityDashboard.tsx
│   │   ├── SustainabilityQuiz.tsx
│   │   └── ResumeAnalyzer.tsx
│   ├── api.ts               # Backend API service
│   └── App.tsx
├── server/
│   ├── models/              # MongoDB models
│   ├── routes/              # Express routes
│   │   ├── auth.js
│   │   ├── carbon.js
│   │   └── vendors.js
│   ├── server.js            # Express server
│   └── .env                 # Environment variables
└── README.md

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)
- Git

### 1. Clone the repository
```bash
git clone https://github.com/thenandinii/ecomatch.git
cd ecomatch
```

### 2. Install frontend dependencies
```bash
npm install
```

### 3. Install backend dependencies
```bash
cd server
npm install
```

### 4. Configure environment variables
Create `server/.env`:
```env
MONGODB_URI=mongodb+srv://your_user:your_password@cluster0.xxxxx.mongodb.net/ecomatch
JWT_SECRET=your_secret_key
```

### 5. Start the backend
```bash
cd server
node server.js
```

### 6. Start the frontend
```bash
# In a new terminal from project root
npm start
```

### 7. Open in browser
Frontend: http://localhost:3000
Backend:  http://localhost:5000

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

### Carbon
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/carbon` | Get user activities |
| POST | `/api/carbon` | Add new activity |
| DELETE | `/api/carbon/:id` | Delete activity |

### Vendors
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/vendors` | Get all vendors |
| GET | `/api/vendors/:id` | Get single vendor |
| POST | `/api/vendors/seed` | Seed sample data |

---

## 🔒 Security
- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ Environment variable protection
- ✅ CORS configuration

---

## 🔮 Future Enhancements
- [ ] Deploy to Vercel + Render
- [ ] AI product recommendations
- [ ] Payment gateway integration
- [ ] Mobile app (React Native)
- [ ] Email notifications
- [ ] Carbon offset marketplace
- [ ] Leaderboard & gamification

---

## 👩‍💻 Author

**Nandini Parashar**
- GitHub: [@thenandinii](https://github.com/thenandinii)

---

## 📝 License

This project is licensed under the MIT License.

---

<div align="center">Made with 💚 for a sustainable future</div>

