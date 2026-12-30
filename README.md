# 🤖 AI Smart Assistant

An AI-powered chatbot application built using React, Node.js, Express, MongoDB and Google Gemini AI.

## 📌 Project Overview

AI Smart Assistant is a web-based chatbot that allows users to interact with an AI assistant through a simple and responsive interface.

Users can create accounts, log in securely, ask questions, receive AI-generated responses and manage their conversation history.

## ✨ Features

- User Registration and Login
- Secure JWT Authentication
- AI-powered Chat using Google Gemini
- Context-aware Conversations
- MongoDB Conversation Storage
- Create New Chats
- View Previous Conversations
- Delete Individual Conversations
- Clear All Chat History
- User Profile
- Dark Mode
- Responsive Design
- Protected Routes

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

### AI Integration
- Google Gemini API
- @google/genai

## 🏗️ Project Structure

```text
AI-SMART-ASSISTANT/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── Chat.jsx
│   └── package.json
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Gajanand-K/AI-SMART-ASSISTANT.git
cd AI-SMART-ASSISTANT
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Backend Environment

Create a `.env` file inside the backend folder.

Add your own configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Never upload your actual `.env` file or API keys to GitHub.

### 4. Start Backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start Frontend

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🧪 Testing

Run backend tests:

```bash
cd backend
npm test
```

Build frontend:

```bash
cd frontend
npm run build
```

## 🔮 Future Enhancements

- Voice-based AI interaction
- PDF document question answering
- File uploads
- Advanced conversation management
- Deployment to cloud platforms
- More AI model options

## 👨‍💻 Developer

**Gajanand K**

GitHub: https://github.com/Gajanand-K

## 📄 License

This project is currently developed for educational and demonstration purposes.
