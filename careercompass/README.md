# CareerCompass AI — AI-Powered Career Guidance & Learning Platform

> **Discover Your Potential. Identify Your Gaps. Build Your Future.**

![Java](https://img.shields.io/badge/Java-17-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.3-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![MySQL](https://img.shields.io/badge/MySQL-8-blue)
![Gemini](https://img.shields.io/badge/Google%20Gemini-AI-4285F4)

CareerCompass AI is a full-stack career development platform for college students and working professionals. It delivers personalized career recommendations across **10 technology domains**, performs dynamic **skill-gap analysis**, generates **12-week learning roadmaps** with sequential stage unlocking, tracks **daily learning streaks**, and provides a **multi-turn AI assistant** powered by Google Gemini.

---

## 🎥 Demo Video

🎬 **[Watch the CareerCompass AI Demo Video (Google Drive)](https://drive.google.com/file/d/1Wxam9GQwdbvJ0yD221J0mgHdKx9cMUT3/view?usp=sharing)**

---

## 🏆 Key Features

1. **Multi-Role Authentication (Student vs. Professional):** Registration and login with role-specific profile fields and automated admin email notifications via **JavaMailSender**.
2. **Career Catalogue & Recommendations:** Dynamic, profile-based career recommendations across **10 technology domains** (Full Stack Developer, AI/ML Engineer, Data Scientist, Cybersecurity Engineer, Cloud Engineer, Java Backend Developer, UI/UX Designer, DevOps Engineer, Data Analyst, and Software Engineer), each with specific roles, technologies, and responsibilities.
3. **Skill-Gap Analysis & Daily Consistency Engine:** Computes skill gaps for any target career, generates a 7-day practice plan, tracks daily learning streaks, and produces weekly progress reports.
4. **12-Week Learning Roadmaps with Stage Unlocking:** Structured across **4 sequential phases** (0% initial completion); advanced phases unlock only after the preceding phase reaches 100%, with completion modals and progress tracking persisted in MySQL.
5. **Multi-Turn AI Assistant (Google Gemini):** Context-aware conversations with server-side API key isolation, persistent chat history (`New Chat` / `Delete Chat`), syntax-highlighted code blocks with copy support, and curated **YouTube, GitHub, and official documentation** resource links.

---

## 🚀 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18 (Vite), Tailwind CSS, React Router DOM v6, Context API, Axios, Recharts, Lucide React |
| **Backend** | Java 17, Spring Boot 3.2.3 (Spring Web, Spring Data JPA, Bean Validation, Spring Mail / JavaMailSender) |
| **Build Tool** | Maven (Maven Wrapper included: `mvnw` / `mvnw.cmd`) |
| **Database** | MySQL 8 (`careercompass_db`) via Hibernate ORM |
| **AI Engine** | Google Gemini API — called exclusively from the Spring Boot backend (never exposed to the browser) |

---

## 🏗️ Architecture & Engineering Highlights

- **Layered Backend Design:** **36 REST API endpoints** across **10 Spring Boot REST controllers**, cleanly separated into `controller` → `service` → `repository` layers with DTO-based request/response contracts, Bean Validation, and centralized `GlobalExceptionHandler` error handling.
- **Secure AI Gateway:** Gemini API requests are proxied through Spring Boot (`GeminiService`), keeping API keys server-side and adding health checks and model-endpoint fallback handling.
- **Stateless REST Communication:** Frontend communicates with backend REST APIs through an Axios client with Vite dev-server proxying (`/api` → `localhost:8080`) for zero-config local CORS handling.
- **Relational Persistence:** 12 JPA entities modeling students, recommendations, skill-gap analyses, roadmaps, tasks, daily learning plans, streaks, weekly reports, saved resources, and chat conversations/messages.

---

## 📁 Project Structure

```text
CareerCompass_AI/
└── careercompass/
    ├── backend/
    │   ├── src/main/java/com/careercompass/
    │   │   ├── config/              # CORS configuration
    │   │   ├── controller/          # Auth, Career, Skill, Roadmap, Learning, Resource, AI Chat, Health
    │   │   ├── dto/                 # Request/response DTOs
    │   │   ├── entity/              # JPA entities (Student, Roadmap, ChatMessage, Streak, etc.)
    │   │   ├── exception/           # GlobalExceptionHandler
    │   │   ├── repository/          # Spring Data JPA repositories
    │   │   └── service/             # Business logic, GeminiService, EmailService, resource search
    │   ├── src/main/resources/
    │   │   └── application.properties
    │   ├── .env.example
    │   ├── mvnw / mvnw.cmd          # Maven Wrapper scripts
    │   └── pom.xml
    └── frontend/
        ├── src/
        │   ├── components/          # Sidebar, Header, ModuleCompletionModal, ErrorBoundary
        │   ├── context/             # AuthContext (Student / Professional sessions)
        │   ├── pages/               # Dashboard, CareerRecommendations, SkillGapAnalysis, Roadmap, AIAssistant
        │   ├── services/            # Axios API client
        │   ├── App.jsx
        │   └── main.jsx
        ├── vite.config.js           # Port 3000 + /api proxy to localhost:8080
        └── package.json
```

---

## 🛠️ Setup & Running Locally

### Prerequisites
- **Java JDK 17+**
- **MySQL 8+** running on port `3306`
- **Node.js 18+ and npm**
- A **Google Gemini API key** ([Google AI Studio](https://aistudio.google.com/))

### 1. Clone the Repository

```bash
git clone https://github.com/mediboyinavamsimohanareddy/CareerCompass_AI.git
cd CareerCompass_AI
```

### 2. Configure Environment Variables (Backend)

The backend reads configuration from environment variables (see `careercompass/backend/.env.example` and `application.properties`):

| Variable | Default | Description |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | *(empty)* | Your Google Gemini API key (required for live AI responses) |
| `SPRING_DATASOURCE_URL` | `jdbc:mysql://localhost:3306/careercompass_db?...` | JDBC URL (`createDatabaseIfNotExist=true` auto-creates the DB) |
| `SPRING_DATASOURCE_USERNAME` | `root` | MySQL username |
| `SPRING_DATASOURCE_PASSWORD` | *(local default in properties)* | MySQL password |

Set them in your terminal before starting the backend:

**Windows (PowerShell):**
```powershell
$env:GEMINI_API_KEY="your_gemini_api_key_here"
$env:SPRING_DATASOURCE_PASSWORD="your_mysql_password"
```

**macOS / Linux (bash/zsh):**
```bash
export GEMINI_API_KEY="your_gemini_api_key_here"
export SPRING_DATASOURCE_PASSWORD="your_mysql_password"
```

> Alternatively, you can set `spring.datasource.password` and `gemini.api.key` directly in `careercompass/backend/src/main/resources/application.properties` for local testing (never commit real credentials).

### 3. Run the Spring Boot Backend

Using the included Maven Wrapper:

```bash
cd careercompass/backend

# Windows
.\mvnw.cmd spring-boot:run

# macOS / Linux
./mvnw spring-boot:run
```

Or with a system-installed Maven: `mvn spring-boot:run`.

The API starts at **`http://localhost:8080`** (health check: `GET http://localhost:8080/api/health`).

### 4. Run the React Frontend

Open a second terminal (environment variables from step 2 are not needed for the frontend):

```bash
cd careercompass/frontend
npm install
npm run dev
```

The app opens at **`http://localhost:3000`**. API requests to `/api` are automatically proxied to `http://localhost:8080` by Vite.

---

## 📡 REST API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Backend service health check |
| `GET` | `/api/ai/health` | Google Gemini API connection status |
| `POST` | `/api/auth/register` | User registration with admin email alert |
| `POST` | `/api/auth/login` | Student / Professional login |
| `GET` | `/api/careers` | List all 10 technology career domains |
| `GET` | `/api/careers/{careerId}` | Career details, job roles, and tech stack |
| `POST` | `/api/career/recommend` | Profile-based career recommendations |
| `POST` | `/api/skills/analyze` | Skill-gap analysis for a target career |
| `GET` | `/api/roadmap/{studentId}/{careerId}` | Get 12-week learning roadmap |
| `PUT` | `/api/roadmap/tasks/{taskId}/progress` | Update roadmap task completion |
| `POST` | `/api/roadmap/reset/{studentId}/{careerId}` | Reset roadmap progress to 0% |
| `POST` | `/api/ai/chat` | Multi-turn AI assistant chat |
| `GET` | `/api/ai/conversations/{studentId}` | Fetch user's chat conversation history |
| `GET` | `/api/learning/daily-plan/{studentId}/{careerId}` | Get 7-day daily practice plan |
| `PUT` | `/api/learning/tasks/{taskId}/complete` | Complete daily task and update streak |
| `GET` | `/api/learning/streak/{studentId}` | Fetch current learning streak |
| `GET` | `/api/learning/weekly-report/{studentId}/{careerId}` | Fetch weekly consistency report |
| `POST` | `/api/resources/save` | Bookmark a learning resource to MySQL |
