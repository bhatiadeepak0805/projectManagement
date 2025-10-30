# ✅ Getting Started Checklist (MongoDB Version)

Follow this step-by-step checklist to get your application running with MongoDB!

## 📋 Pre-Setup Checklist

- [ ] **MongoDB is installed** (version 4.4+)
  - **Local**: Download from https://www.mongodb.com/try/download/community
  - **Cloud**: MongoDB Atlas (free tier) - https://www.mongodb.com/cloud/atlas
  - **Or Docker**: `docker run --name mongodb -p 27017:27017 -d mongo`

- [ ] **Node.js is installed** (version 16+)
  - Check: `node --version`
  - Download: https://nodejs.org/

- [ ] **All dependencies are installed**
  - Run: `npm install` (if not already done)

---

## 🗄️ Database Setup

### Option A: Local MongoDB

- [ ] **MongoDB service is running**
  ```powershell
  # Windows - Check if MongoDB is running
  Get-Service MongoDB
  
  # Start MongoDB (if stopped)
  net start MongoDB
  
  # Or start manually:
  mongod
  ```

- [ ] **Update `.env` file with local MongoDB connection**
  ```env
  DATABASE_URL="mongodb://localhost:27017/projectmanagement"
  ```

### Option B: MongoDB Atlas (Cloud)

- [ ] **Create MongoDB Atlas account**
  1. Go to: https://www.mongodb.com/cloud/atlas/register
  2. Create a free M0 cluster
  3. Create database user (Database Access)
  4. Add IP address (Network Access) - use 0.0.0.0/0 for dev

- [ ] **Get connection string**
  1. Click "Connect" on your cluster
  2. Choose "Connect your application"
  3. Copy the connection string

- [ ] **Update `.env` file with Atlas connection**
  ```env
  DATABASE_URL="mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/projectmanagement?retryWrites=true&w=majority"
  ```
  ⚠️ Replace username, password, and cluster address!

---

## 🚀 Setup Database Schema

- [ ] **Generate Prisma Client**
  ```powershell
  npm run prisma:generate
  ```

- [ ] **Push schema to MongoDB**
  ```powershell
  npm run prisma:push
  ```
  ✅ This creates all collections in MongoDB (no migrations needed!)

- [ ] **Seed sample data (optional but recommended)**
  ```powershell
  npm run prisma:seed
  ```
  This creates:
  - 3 users (john@example.com, jane@example.com, bob@example.com)
  - 1 workspace
  - 2 projects
  - 5 tasks
  - 3 comments
  - Password for all: `password123`

---

## 🔐 Authentication Setup

### Manual Auth (Email/Password)
- [x] Already configured! ✅
- [ ] **Test it**: Register a new account after starting the app

### Google OAuth (Optional)
- [ ] **Get Google OAuth credentials**
  1. Go to: https://console.cloud.google.com/
  2. Create new project
  3. Enable Google+ API
  4. Create OAuth 2.0 credentials
  5. Add authorized redirect: `http://localhost:5000/api/auth/google/callback`

- [ ] **Update `.env` with Google credentials**
  ```env
  GOOGLE_CLIENT_ID="your-client-id.apps.googleusercontent.com"
  GOOGLE_CLIENT_SECRET="your-client-secret"
  ```

- [ ] **Skip Google OAuth for now?**
  - You can use email/password auth without Google OAuth
  - Google button will simply not work until configured

---

## 🚀 Starting the Application

### Backend Server
- [ ] **Open Terminal 1**
  ```powershell
  cd "d:\Deepak Bhatia\USICT\Semester_3\ProjectManagementApp"
  npm run server:dev
  ```

- [ ] **Verify backend is running**
  - Console shows: `Server running on port 5000`
  - Visit: http://localhost:5000/health
  - Should see: `{"success":true,"message":"Server is running"}`

### Frontend Server
- [ ] **Open Terminal 2 (new terminal)**
  ```powershell
  cd "d:\Deepak Bhatia\USICT\Semester_3\ProjectManagementApp"
  npm run dev
  ```

- [ ] **Verify frontend is running**
  - Console shows Vite dev server URL
  - Visit: http://localhost:5173
  - Should see login page

---

## 🧪 Testing the Application

### Test Authentication
- [ ] **Register a new account**
  1. Go to: http://localhost:5173/register
  2. Fill in: Name, Email, Password
  3. Click "Sign up"
  4. Should redirect to dashboard

- [ ] **Login with seeded account**
  1. Go to: http://localhost:5173/login
  2. Email: `john@example.com`
  3. Password: `password123`
  4. Click "Sign in"
  5. Should see dashboard

- [ ] **Test Google OAuth** (if configured)
  1. Click "Sign in with Google"
  2. Select Google account
  3. Should redirect back and login

### Test Protected Routes
- [ ] **Try accessing dashboard without login**
  1. Logout (or open incognito)
  2. Visit: http://localhost:5173/
  3. Should redirect to: http://localhost:5173/login

- [ ] **Navigate through the app**
  - [ ] Dashboard loads
  - [ ] Sidebar shows
  - [ ] Can switch workspaces
  - [ ] Can view projects
  - [ ] Can view tasks

---

## 🔍 Verify Database

- [ ] **Open Prisma Studio** (Database GUI)
  ```powershell
  npm run prisma:studio
  ```
  Opens at: http://localhost:5555

- [ ] **Check data in Prisma Studio**
  - [ ] User table has records
  - [ ] Workspace table has records
  - [ ] Project table has records
  - [ ] Task table has records

---

## 🐛 Troubleshooting

### Can't connect to database?
- [ ] Check PostgreSQL is running: `Get-Service postgresql*`
- [ ] Verify DATABASE_URL in `.env`
- [ ] Try connecting manually: `psql -U postgres -d projectmanagement`

### Backend won't start?
- [ ] Check port 5000 is free: `netstat -ano | findstr :5000`
- [ ] Check .env file exists and is valid
- [ ] Run: `npm run prisma:generate` again

### Frontend won't start?
- [ ] Check port 5173 is free
- [ ] Clear cache: Delete `node_modules/.vite`
- [ ] Restart Vite: `npm run dev`

### "Prisma Client not generated"?
- [ ] Run: `npm run prisma:generate`
- [ ] Check `node_modules/@prisma/client` exists

### Login not working?
- [ ] Check backend is running (Terminal 1)
- [ ] Check browser console for errors (F12)
- [ ] Verify user exists in database (Prisma Studio)
- [ ] Clear localStorage: `localStorage.clear()` in console

### CORS errors?
- [ ] Verify CLIENT_URL in backend `.env` matches frontend port
- [ ] Check VITE_API_URL in `.env.local`

---

## 📊 Quick Status Check

Run this command to verify everything:

```powershell
# Check if servers are running
netstat -ano | findstr :5000    # Backend
netstat -ano | findstr :5173    # Frontend
netstat -ano | findstr :5432    # PostgreSQL

# Check Prisma Client
npm run prisma:generate

# Test database connection
npm run prisma:studio
```

---

## ✨ You're Ready!

If you've checked all the boxes above, your application is fully set up!

### Next Steps:
1. **Create your first workspace** in the dashboard
2. **Add a project** to the workspace
3. **Create tasks** for the project
4. **Invite team members** (add more users first)

### Documentation:
- 📖 **SETUP_GUIDE.md** - Detailed setup instructions
- 🏗️ **ARCHITECTURE.md** - System architecture diagrams
- 📝 **RESTORATION_SUMMARY.md** - What was built

---

## 🎯 Development Workflow

```
┌─────────────────────────────────────────┐
│  1. Make code changes                   │
│  2. Save files (auto-reload)            │
│  3. Check browser (frontend)            │
│  4. Check terminal (backend)            │
│  5. Test in Prisma Studio (database)   │
│  6. Commit changes (git)                │
└─────────────────────────────────────────┘
```

---

**🎉 Happy Coding!**
