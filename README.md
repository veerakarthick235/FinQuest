# FinQuest 💰

**A gamified journey to financial literacy.**

FinQuest is a full-stack MERN application built for the **Hackonomics 2026** hackathon. It's an interactive and engaging platform designed to educate users on a wide range of financial topics, from basic budgeting to complex investment strategies, all through a fun, quiz-based experience.


## ✨ Features

* **Interactive Quizzes:** 12+ financial topics with over 300 questions across Beginner, Intermediate, and Advanced difficulty levels.
* **Gamification Engine:**
    * **Points System:** Users earn points for correct answers, encouraging continued learning.
    * **Badges:** Users can unlock achievement badges for mastering topics.
* **Secure User Authentication:** Full registration and login system using JWT (JSON Web Tokens) and password hashing with bcrypt.
* **Protected Routes:** The main dashboard and quizzes are only accessible to logged-in users.
* **Dynamic & Scalable Content:** All quest and question content is managed through a simple JSON file, allowing for easy expansion without touching the server logic.
* **Modern UI/UX:** A beautiful, fully responsive interface with a futuristic finance theme, smooth animations, and an interactive quiz sidebar to track progress.

## 🚀 Tech Stack

* **Frontend:** React, React Router, Axios
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (with Mongoose)
* **Authentication:** JSON Web Tokens (JWT), bcryptjs
* **Animations:** Lottie for lightweight, high-quality animations

## ⚙️ Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js installed
* A MongoDB Atlas account or a local MongoDB instance

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/FinQuest-App.git](https://github.com/YOUR_USERNAME/FinQuest-App.git)
    cd FinQuest-App
    ```
2.  **Install root dependencies:**
    ```bash
    npm install
    ```
3.  **Install server dependencies:**
    ```bash
    npm install --prefix server
    ```
4.  **Install client dependencies:**
    ```bash
    npm install --prefix client
    ```
5.  **Set up environment variables:**
    * Create a file named `.env` in the `server` directory.
    * Add your MongoDB connection string and a JWT secret:
        ```
        MONGO_URI=your_mongodb_connection_string
        JWT_SECRET=your_super_secret_jwt_key
        ```
### Running the Application

1.  From the root directory, run the following command to start both the client and server:
    ```bash
    npm run dev
    ```
2.  Open your browser and navigate to `http://localhost:3000`.

---

## This is just the beginning of the journey! We have a clear roadmap for the future of FinQuest:

Dynamic Badges & Leaderboards: Implement the backend logic to automatically award badges and create a global leaderboard where users can compete based on their points.

Personalized Learning Paths: Suggest new quests to users based on the topics they struggle with or excel at.

Social Features: Allow users to challenge their friends to specific quests and share their achievements.

Native Mobile App: Develop a mobile version of FinQuest for learning on the go
