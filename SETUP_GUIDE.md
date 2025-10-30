# Project Management App - Setup Guide

Your full-stack Project Management application with authentication and database integration has been successfully restored!

## 🎯 What Was Built

### Backend (Express + Prisma + PostgreSQL)
- **Authentication System**: Manual email/password + Google OAuth
- **Database ORM**: Prisma with PostgreSQL
- **JWT**: Token-based authentication
- **API Structure**: RESTful endpoints for workspaces, projects, tasks

### Frontend (React + Redux + React Router)
- **Authentication Pages**: Login, Register with Google OAuth button
- **Protected Routes**: All app routes require authentication
- **Auth Context**: Global authentication state management
- **API Service**: Axios instance with JWT interceptors

## 📦 Prerequisites

1. **Node.js** (v16 or higher)
2. **PostgreSQL** (v12 or higher)
3. **Git** (optional, but recommended)

## 🚀 Setup Instructions

### Step 1: Database Setup

1. **Install PostgreSQL** (if not installed):
   - Download from: https://www.postgresql.org/download/
   - Or use Docker: `docker run --name postgres-pm -e POSTGRES_PASSWORD=yourpassword -p 5432:5432 -d postgres`

2. **Create Database**:
   ```bash
   # Connect to PostgreSQL
   psql -U postgres
   
   # Create database
   CREATE DATABASE projectmanagement;
   
   # Exit psql
   \q
   ```

### Step 2: Configure Environment Variables

1. **Update `.env` file** with your actual database credentials:
   ```env
   DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/projectmanagement?schema=public"
   ```

2. **Set JWT Secret** (generate a random string):
   ```env
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   ```

### Step 3: Google OAuth Setup (Optional but Recommended)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Google+ API**
4. Create **OAuth 2.0 Credentials**:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:5000/api/auth/google/callback`
5. Copy **Client ID** and **Client Secret** to `.env`:
   ```env
   GOOGLE_CLIENT_ID="your-google-client-id.apps.googleusercontent.com"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   ```

### Step 4: Install Dependencies & Setup Database

```powershell
# Make sure you're in the project directory
cd "d:\Deepak Bhatia\USICT\Semester_3\ProjectManagementApp"

# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# (Optional) Seed database with sample data
npm run prisma:seed
```

### Step 5: Start the Application

Open **two terminal windows**:

**Terminal 1 - Backend Server:**
```powershell
npm run server:dev
```

**Terminal 2 - Frontend Dev Server:**
```powershell
npm run dev
```

### Step 6: Access the Application

1. **Frontend**: http://localhost:5173
2. **Backend API**: http://localhost:5000
3. **API Health Check**: http://localhost:5000/health

## 🎨 First Steps

1. **Register a new account** at http://localhost:5173/register
2. **Or login with Google** (if configured)
3. **Create your first workspace**
4. **Add projects and tasks**

## 📁 Project Structure

```
ProjectManagementApp/
├── server/                      # Backend (Express + Prisma)
│   ├── config/
│   │   ├── prisma.js           # Prisma client configuration
│   │   └── passport.js         # Google OAuth strategy
│   ├── controllers/
│   │   ├── authController.js   # Auth: register, login, getMe
│   │   ├── workspaceController.js
│   │   ├── projectController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── auth.js             # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js
│   │   ├── workspace.js
│   │   ├── project.js
│   │   └── task.js
│   ├── utils/
│   │   └── jwt.js              # JWT generation/verification
│   └── index.js                # Express server entry point
│
├── prisma/
│   └── schema.prisma           # Database schema (8 models)
│
├── src/                        # Frontend (React + Redux)
│   ├── api/
│   │   └── api.js              # Axios instance + API methods
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication context
│   ├── pages/
│   │   ├── Login.jsx           # Login page
│   │   ├── Register.jsx        # Register page
│   │   ├── Dashboard.jsx
│   │   ├── Projects.jsx
│   │   └── ...
│   ├── components/
│   │   ├── ProtectedRoute.jsx  # Route guard component
│   │   └── ...
│   └── App.jsx                 # Main app with routes
│
├── .env                        # Backend environment variables
├── .env.local                  # Frontend environment variables
└── package.json
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `GET /api/auth/google` - Google OAuth login
- `GET /api/auth/google/callback` - Google OAuth callback

### Workspaces (All Protected)
- `GET /api/workspaces` - Get user workspaces
- `GET /api/workspaces/:id` - Get workspace details
- `POST /api/workspaces` - Create workspace
- `PUT /api/workspaces/:id` - Update workspace
- `DELETE /api/workspaces/:id` - Delete workspace
- `POST /api/workspaces/:id/members` - Add member

### Projects (All Protected)
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Add member

### Tasks (All Protected)
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task details
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/comments` - Add comment

## 🛠️ Useful Commands

```powershell
# Development
npm run dev              # Start frontend (Vite)
npm run server:dev       # Start backend with nodemon
npm run server           # Start backend (production)

# Database Management
npm run prisma:generate  # Generate Prisma Client
npm run prisma:migrate   # Run migrations
npm run prisma:studio    # Open Prisma Studio GUI
npm run prisma:seed      # Seed database with sample data

# Production Build
npm run build            # Build frontend for production
```

## 📊 Database Schema

### Models Created:
1. **User** - Authentication & profile
2. **Workspace** - Top-level container
3. **WorkspaceMember** - Workspace membership & roles
4. **Project** - Projects within workspaces
5. **ProjectMember** - Project membership & roles
6. **Task** - Tasks within projects
7. **Comment** - Task comments

### Enums:
- `WorkspaceRole`: ADMIN, MEMBER
- `ProjectRole`: TEAM_LEAD, MEMBER
- `TaskStatus`: TODO, IN_PROGRESS, REVIEW, DONE
- `TaskType`: TASK, BUG, FEATURE, IMPROVEMENT
- `ProjectStatus`: PLANNING, ACTIVE, ON_HOLD, COMPLETED, ARCHIVED
- `Priority`: LOW, MEDIUM, HIGH, URGENT

## 🔒 Security Features

- **Password Hashing**: bcrypt with 10 salt rounds
- **JWT Tokens**: 7-day expiration
- **HTTP-Only Cookies**: Session management
- **CORS**: Configured for localhost development
- **Protected Routes**: Frontend and backend authentication
- **Token Refresh**: Automatic token validation

## ⚠️ Troubleshooting

### Database Connection Issues
```powershell
# Check PostgreSQL is running
Get-Service -Name postgresql*

# Start PostgreSQL service if stopped
Start-Service postgresql-x64-14  # (adjust version number)
```

### Port Already in Use
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Prisma Client Not Generated
```powershell
npm run prisma:generate
```

### Migration Errors
```powershell
# Reset database (⚠️ DELETES ALL DATA)
npx prisma migrate reset

# Then run migrations again
npm run prisma:migrate
```

## 🎉 Next Steps

1. **Customize the Schema**: Add more fields to models as needed
2. **Create Seed Data**: Populate `prisma/seed.js` for testing
3. **Update Frontend Components**: Connect to real API endpoints
4. **Add File Uploads**: Implement profile pictures, attachments
5. **Email Notifications**: Setup email service for invitations
6. **Real-time Updates**: Add WebSocket for live collaboration

## 📝 Notes

- All passwords are securely hashed with bcrypt
- JWT tokens are stored in localStorage (consider httpOnly cookies for production)
- Google OAuth requires setup in Google Cloud Console
- Database schema uses UUID for all primary keys
- All timestamps are automatically managed by Prisma

## 🤝 Contributing

See `CONTRIBUTING.md` for contribution guidelines.

## 📄 License

See `LICENSE.md` for license information.

---

**Your application is ready! Start the servers and begin building! 🚀**
