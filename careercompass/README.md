# CAREERCOMPASS AI — Full-Stack Prototype

> **Tagline:** “Discover Your Potential. Identify Your Gaps. Build Your Future.”

CareerCompass AI is a dynamic, AI-powered career development platform built for college students and professionals. It provides personalized career recommendations across 10 technology domains, identifies skill gaps, tracks daily learning consistency, generates 12-week learning roadmaps with stage unlocking, and features a ChatGPT-like AI Assistant powered by Google Gemini.

---

## 📹 Video Demonstration for Hackathon Jury

🎥 **Google Drive Demo Video Link:**
[Click here to watch the complete CareerCompass AI Video Demonstration](https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_VIDEO_LINK_HERE/view?usp=sharing)

*(Note: Replace the link above with your exact Google Drive video URL)*

---

## 🚀 Tech Stack

### Frontend
- **Framework:** React.js (Vite)
- **Styling:** Tailwind CSS (custom SaaS design matching 4px grid tokens)
- **Icons:** Lucide React
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios
- **Charts:** Recharts

### Backend
- **Language:** Java 17
- **Framework:** Spring Boot 3.2.x (Spring Web, Spring Data JPA, Validation, JavaMailSender)
- **Build Tool:** Maven (with portable Maven wrapper `mvnw.cmd`)
- **Database:** MySQL (`careercompass_db`)
- **AI Engine:** Google Gemini API (`gemini-3.5-flash`) called exclusively from Spring Boot backend

---

## 📁 Project Structure

```text
careercompass/
├── backend/
│   ├── src/main/java/com/careercompass/
│   │   ├── config/              # CorsConfig (CORS allowed for React frontend)
│   │   ├── controller/          # AiChatController, AuthController, CareerController, DailyLearningController, HealthController, ResourceController, RoadmapController, SkillController, StudentController
│   │   ├── dto/                 # AssistantChatDTO, AuthDTO, CareerRecommendDTO, ResourceDTO, RoadmapDTO, SkillAnalysisDTO, StudentProfileDTO
│   │   ├── entity/              # CareerRecommendation, ChatConversation, ChatMessage, DailyLearningPlan, DailyLearningTask, LearningRoadmap, LearningStreak, RoadmapTask, SavedResource, SkillGapAnalysis, Student, WeeklyLearningReport
│   │   ├── exception/           # GlobalExceptionHandler
│   │   ├── repository/          # JPA Repositories
│   │   └── service/             # AiChatService, AuthService, CareerDataService, CareerRecommendationService, DailyLearningService, DocumentationSearchService, EmailService, GeminiService, GitHubResourceService, LearningRoadmapService, ResourceSearchService, SkillGapAnalysisService, StudentService, YouTubeResourceService
│   ├── src/main/resources/
│   │   └── application.properties # MySQL & Gemini AI Configuration
│   ├── .env.example
│   └── pom.xml
└── frontend/
    ├── src/
    │   ├── components/          # ErrorBoundary, Header, ModuleCompletionModal, Sidebar, DemoBanner
    │   ├── context/             # AuthContext (Student vs Professional Session)
    │   ├── pages/               # AIAssistant, CareerDetails, CareerRecommendations, Dashboard, LearningRoadmap, Login, MyProfile, Settings, SkillGapAnalysis
    │   ├── services/            # Axios API Client
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 🛠️ Step-by-Step Setup & Running Guide

### 1. Database Setup (MySQL)
Create the MySQL database:
```sql
CREATE DATABASE careercompass_db;
```

### 2. Backend Setup (Java 17 + Spring Boot)
1. Navigate to the backend directory:
   ```bash
   cd careercompass/backend
   ```
2. Update `src/main/resources/application.properties` with your MySQL and Gemini credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/careercompass_db?createDatabaseIfNotExist=true&useSSL=false
   spring.datasource.username=root
   spring.datasource.password=your_mysql_password
   gemini.api.key=YOUR_GEMINI_API_KEY
   ```
3. Build and run the Spring Boot application using the portable Maven wrapper:
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```
   The backend will start at `http://localhost:8080`.

### 3. Frontend Setup (React + Vite + Tailwind)
1. Navigate to the frontend directory:
   ```bash
   cd careercompass/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will start at `http://localhost:3000`.

---

## 📡 REST API Documentation

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Backend service health check |
| `GET` | `/api/ai/health` | Google Gemini API connection status check |
| `POST` | `/api/auth/login` | Student / Professional authentication |
| `POST` | `/api/auth/register` | Account registration with Admin Email Alert |
| `GET` | `/api/careers` | Catalogue of all 10 technology careers |
| `GET` | `/api/careers/{careerId}` | Career details, job roles & technology stack |
| `POST` | `/api/career/recommend` | Dynamic profile-based career recommendations |
| `POST` | `/api/skills/analyze` | Dynamic career skill gap analysis |
| `GET` | `/api/roadmap/{studentId}/{careerId}` | Career-specific 12-week roadmap |
| `PUT` | `/api/roadmap/tasks/{taskId}/progress` | Toggle roadmap task completion status |
| `POST` | `/api/roadmap/reset/{studentId}/{careerId}` | Reset roadmap progress back to 0% |
| `POST` | `/api/ai/chat` | Multi-turn ChatGPT-like general-purpose AI chat |
| `GET` | `/api/ai/conversations/{studentId}` | Fetch student chat conversation history |
| `GET` | `/api/learning/daily-plan/{studentId}/{careerId}` | 7-day daily skill improvement plan |
| `PUT` | `/api/learning/tasks/{taskId}/complete` | Complete daily learning task & update streak |
| `GET` | `/api/learning/streak/{studentId}` | Fetch daily learning streak |
| `GET` | `/api/learning/weekly-report/{studentId}/{careerId}` | Fetch weekly consistency report |
| `POST` | `/api/resources/save` | Bookmark learning resource to MySQL |

---

## 🏆 Key Features Implemented

1. **Multi-Role Authentication (Student vs Professional):** Login and registration with role-specific profile fields and automated admin email notification dispatch upon signup/login.
2. **10 Dynamic Technology Careers:** Full Stack Developer, AI/ML Engineer, Data Scientist, Cybersecurity Engineer, Cloud Engineer, Java Backend Developer, UI/UX Designer, DevOps Engineer, Data Analyst, and Software Engineer with specific job roles, technologies, and responsibilities.
3. **Dynamic Skill Gap Analysis & Daily Consistency System:** Calculates skill gaps for any selected career, features a 7-day daily practice plan, a daily consistency streak counter (🔥), and a weekly progress report modal.
4. **Learning Roadmap & Stage Unlocking:** 12-week roadmap across 4 phases starting at **0% completion**. Stage 2, 3, and 4 unlock sequentially as previous stages reach 100% completion. Features a celebratory **Module Completion Modal** with confetti animations and motivational quotes.
5. **ChatGPT-like General-Purpose AI Assistant:** Powered by Google Gemini (`gemini-3.5-flash`) with multi-turn conversation memory, chat history sidebar (`New Chat`, `Delete Chat`), dark code syntax blocks with a `Copy Code` button, and topic-specific YouTube, GitHub, and Official Documentation resource links.
