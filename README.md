# CareerOS — AI-Powered Career Operating System 

> Your career journey, organized in one intelligent workspace.

CareerOS is an AI-powered Career Operating System designed to help students and aspiring software developers discover career paths, identify skill gaps, build personalized learning roadmaps, develop projects, explore opportunities and prepare for internships and software engineering roles.

Built as a hackathon MVP for the **Google for Developers Hackathon**, CareerOS brings essential career-development tools together in one unified platform.

---

##  Key Features

CareerOS consists of eight interconnected modules:

### 1.  Discover
- Explore potential technology career paths.
- Assess current skills and career interests.
- Identify skill gaps.
- Get personalized career recommendations.

### 2.  Career Roadmap
- Personalized Java Full Stack Developer roadmap.
- Structured learning phases and milestones.
- Track completed and pending tasks.
- Monitor overall learning progress.

### 3.  Learn & Upskill
- Explore programming and development resources.
- Practice through interactive quizzes.
- Discover recommended learning topics.
- Strengthen technical fundamentals.

### 4.  Build & Showcase
- Discover project ideas based on career goals.
- Create and manage project workspaces.
- Track project milestones.
- Add GitHub repository links.
- Showcase practical development experience.

### 5.  Opportunities
- Explore hackathons, competitions, and workshops.
- Bookmark interesting opportunities.
- Organize upcoming events.
- Clearly distinguish sample listings from verified opportunities.

### 6.  Professional Identity
- Organize professional information.
- Manage technical skills and achievements.
- Build resume information.
- Improve portfolio and professional profiles.

### 7.  Internships & Jobs
- Explore sample internship and job listings.
- Track application progress.
- Organize application details.
- Prepare for technical interviews.

### 8.  AI Career Agent
- Ask career-related questions.
- Get personalized learning recommendations.
- Generate study plans.
- Receive project suggestions.
- Practice interview preparation.

---

##  Student Dashboard

The dashboard provides a centralized overview of career development:

- Career readiness overview.
- Learning analytics.
- Weekly learning progress.
- Roadmap completion.
- Upcoming milestones.
- Personalized recommendations.

Progress is connected to the shared student profile and learning activities.

---

##  UI & Design

CareerOS uses a premium dark SaaS interface inspired by modern developer platforms.

- Dark theme with a professional visual hierarchy.
- Purple and cyan accent colors.
- Responsive desktop and mobile layouts.
- Modern cards and dashboard components.
- Subtle gradients and glass effects.
- Consistent icons and interactive elements.

---

##  Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| TypeScript | Type safety and maintainability |
| Vite | Development server and build tooling |
| Tailwind CSS | Responsive styling |
| Lucide Icons | Interface icons |
| Recharts | Dashboard analytics and charts |
| LocalStorage | Demo data persistence |
| Node.js | Backend runtime |
| Gemini API | Optional AI-powered assistance |

*The implemented stack may vary slightly depending on the final project configuration.*

---

##  Project Structure

```text
careeros/
│
├── node_modules/
│
├── src/
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   └── Reusable UI components
│   │
│   ├── context/
│   │   └── Shared application state
│   │
│   ├── data/
│   │   └── Demo data and configurations
│   │
│   ├── pages/
│   │   └── Application pages and modules
│   │
│   ├── types/
│   │   └── TypeScript type definitions
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .env
├── .env.example
├── .gitignore
├── bun.lock
├── index.html
├── metadata.json
├── package-lock.json
├── package.json
├── README.md
├── server.ts
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

##  Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (a version compatible with your Vite configuration).
- npm.
- Git.
- Visual Studio Code (recommended).

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/CareerOS.git
```

### 2. Navigate to the project

```bash
cd CareerOS
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file using the example configuration:

```bash
cp .env.example .env
```

On Windows PowerShell, you can use:

```powershell
Copy-Item .env.example .env
```

Add the required environment variables if you use optional integrations.


### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 6. Create a production build

```bash
npm run build
```

---

##  Data Persistence & AI

### LocalStorage

CareerOS uses browser LocalStorage for demo persistence, including supported profile information, roadmap progress, projects and bookmarked opportunities.

This allows users to interact with the MVP without requiring a database setup.

### AI Career Agent

The application supports a demo assistant when Gemini integration is not configured.

When Gemini integration is enabled, AI requests should be handled through secure server-side code. API keys must never be exposed in client-side code or committed to the repository.

### Demo Data

Some dashboards, opportunities, recommendations and listings may use sample data.

Sample listings are for demonstration purposes and should not be interpreted as verified live opportunities.

---

##  Deployment

CareerOS is prepared for deployment using Vercel.

1. Push the project to GitHub.
2. Sign in to [Vercel](https://vercel.com/).
3. Import the GitHub repository.
4. Configure the required environment variables.
5. Deploy the application.
6. Test the deployed application on desktop and mobile.



## 🛣️ Development Roadmap & Git Commit Plan

The project is organized into five meaningful development milestones.

| Commit | Development milestone |
|---|---|
| 1 | Initial setup, project structure and UI foundation |
| 2 | Landing page, navigation and dashboard |
| 3 | Discover, Roadmap, Learn and Upskill |
| 4 | Projects, Opportunities, Identity and Jobs |
| 5 | AI Career Agent, persistence, testing and deployment preparation |


## 🎯 Project Vision

CareerOS aims to simplify the transition from learning to employment.

Instead of managing career development across multiple disconnected platforms, students can use one workspace to:

**Discover → Learn → Build → Showcase → Apply → Grow**

The goal is to help students transform their skills, projects, and learning efforts into meaningful career opportunities.

---

## 👨‍💻 Built For

**Google for Developers Hackathon**

**Project:** CareerOS — AI-Powered Career Operating System

**Category:** AI / Developer Productivity / Career Development

---

If you find CareerOS interesting, consider starring the repository and sharing your feedback.

**CareerOS — Build Skills. Build Projects. Build Your Future.**