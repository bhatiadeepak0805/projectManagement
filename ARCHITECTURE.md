# 📐 Application Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                             │
│                     http://localhost:5173                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐         │
│  │   Login.jsx  │    │ Register.jsx │    │  Dashboard   │         │
│  └──────────────┘    └──────────────┘    └──────────────┘         │
│         │                   │                    │                  │
│         └───────────────────┴────────────────────┘                  │
│                            │                                         │
│                   ┌────────▼─────────┐                              │
│                   │  AuthContext.jsx │                              │
│                   └────────┬─────────┘                              │
│                            │                                         │
│                   ┌────────▼─────────┐                              │
│                   │   api/api.js     │  ◄── Axios + JWT             │
│                   │  (API Service)   │      Interceptors            │
│                   └────────┬─────────┘                              │
└─────────────────────────────┼─────────────────────────────────────┘
                              │
                              │ HTTP Requests
                              │ Bearer Token
                              │
┌─────────────────────────────▼─────────────────────────────────────┐
│                        BACKEND (Express)                            │
│                     http://localhost:5000                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                     server/index.js                           │  │
│  │  • CORS • Session • Passport • Cookie Parser                 │  │
│  └───────────────────────────┬──────────────────────────────────┘  │
│                              │                                      │
│         ┌────────────────────┼────────────────────┐                │
│         │                    │                    │                │
│  ┌──────▼──────┐   ┌────────▼────────┐   ┌──────▼──────┐         │
│  │   Routes    │   │   Routes        │   │   Routes    │         │
│  │  auth.js    │   │ workspace.js    │   │ project.js  │         │
│  └──────┬──────┘   └────────┬────────┘   └──────┬──────┘         │
│         │                    │                    │                │
│  ┌──────▼──────────┐  ┌──────▼──────────┐  ┌─────▼───────┐       │
│  │  Middleware     │  │  Middleware     │  │  Middleware │       │
│  │  auth.js        │  │  auth.js        │  │  auth.js    │       │
│  │  (JWT Verify)   │  │  (JWT Verify)   │  │  (JWT Verify│       │
│  └──────┬──────────┘  └──────┬──────────┘  └─────┬───────┘       │
│         │                    │                    │                │
│  ┌──────▼────────────────────▼────────────────────▼──────┐        │
│  │              Controllers                               │        │
│  │  • authController.js (register, login, getMe)         │        │
│  │  • workspaceController.js (CRUD + members)            │        │
│  │  • projectController.js (CRUD + members)              │        │
│  │  • taskController.js (CRUD + comments)                │        │
│  └────────────────────────┬──────────────────────────────┘        │
│                           │                                        │
│  ┌────────────────────────▼──────────────────────────────┐        │
│  │              Prisma Client (ORM)                       │        │
│  │  • Query builder • Type safety • Migrations            │        │
│  └────────────────────────┬──────────────────────────────┘        │
└─────────────────────────────┼─────────────────────────────────────┘
                              │
                              │ SQL Queries
                              │
┌─────────────────────────────▼─────────────────────────────────────┐
│                   PostgreSQL Database                               │
│                      localhost:5432                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────┐  ┌──────────────┐  ┌─────────┐  ┌──────────┐        │
│  │   User   │  │  Workspace   │  │ Project │  │   Task   │        │
│  │          │  │              │  │         │  │          │        │
│  │ • email  │  │ • name       │  │ • name  │  │ • title  │        │
│  │ • pass   │  │ • slug       │  │ • status│  │ • status │        │
│  │ • googleId  │ • owner     │  │ • owner │  │ • assignee│       │
│  └────┬─────┘  └──────┬───────┘  └────┬────┘  └────┬─────┘        │
│       │               │                │            │              │
│  ┌────▼──────┐   ┌────▼────────┐  ┌───▼──────┐  ┌─▼──────┐       │
│  │ Workspace │   │   Project   │  │  Project │  │Comment │       │
│  │  Member   │   │   Member    │  │  Member  │  │        │       │
│  │           │   │             │  │          │  │ • author       │
│  │ • role    │   │ • role      │  │ • role   │  │ • content│      │
│  └───────────┘   └─────────────┘  └──────────┘  └────────┘       │
│                                                                      │
│  Roles: ADMIN, MEMBER, TEAM_LEAD                                   │
│  Status: TODO, IN_PROGRESS, REVIEW, DONE                           │
│  Priority: LOW, MEDIUM, HIGH, URGENT                               │
└─────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════
                      AUTHENTICATION FLOW
═══════════════════════════════════════════════════════════════════════

Option 1: Email/Password
─────────────────────────
User → Register → Hash Password (bcrypt) → Save to DB
                                          ↓
User → Login → Verify Password → Generate JWT → Send to Client
                                                     ↓
                                              localStorage.setItem('token')
                                                     ↓
                                    All API Requests include:
                                    Authorization: Bearer <token>


Option 2: Google OAuth
───────────────────────
User → Click "Google" → Redirect to Google
                              ↓
                    User Authorizes → Google Callback
                              ↓
              Find/Create User → Generate JWT → Send to Client
                                                     ↓
                                              localStorage.setItem('token')


═══════════════════════════════════════════════════════════════════════
                        DATA FLOW EXAMPLE
═══════════════════════════════════════════════════════════════════════

Creating a New Task:
────────────────────

1. User fills form in CreateTaskDialog.jsx
2. Form submits → taskAPI.createTask({ title, projectId, ... })
3. Axios adds JWT: Authorization: Bearer eyJhbGc...
4. Request hits: POST /api/tasks
5. Middleware checks JWT → extracts user ID → attaches to req.user
6. taskController.createTask() validates project membership
7. Prisma query: prisma.task.create({ data: { ... } })
8. PostgreSQL INSERT INTO tasks ...
9. Response: { success: true, data: { task } }
10. Frontend updates state/UI with new task


═══════════════════════════════════════════════════════════════════════
                        SECURITY LAYERS
═══════════════════════════════════════════════════════════════════════

1. Password Hashing (bcrypt, 10 salt rounds)
2. JWT Tokens (signed with secret)
3. Bearer Token Authentication (all protected routes)
4. Middleware Verification (auth.js)
5. Database Permissions (Prisma role checks)
6. CORS (only localhost:5173 allowed)
7. HTTP-Only Cookies (session)
8. Input Validation (controllers)


═══════════════════════════════════════════════════════════════════════
                     FOLDER STRUCTURE
═══════════════════════════════════════════════════════════════════════

ProjectManagementApp/
│
├── server/                    # Backend
│   ├── config/                # Prisma, Passport
│   ├── controllers/           # Business logic
│   ├── middleware/            # Auth verification
│   ├── routes/                # API endpoints
│   ├── utils/                 # JWT helpers
│   └── index.js               # Server entry
│
├── prisma/
│   ├── schema.prisma          # Database models
│   └── seed.js                # Sample data
│
├── src/                       # Frontend
│   ├── api/                   # Axios + API methods
│   ├── app/                   # Redux store
│   ├── assets/                # Static files
│   ├── components/            # React components
│   ├── context/               # Auth context
│   ├── features/              # Redux slices
│   ├── pages/                 # Route pages
│   ├── App.jsx                # Main app
│   └── main.jsx               # Entry point
│
├── .env                       # Backend env vars
├── .env.local                 # Frontend env vars
├── package.json               # Dependencies
└── vite.config.js             # Vite config


═══════════════════════════════════════════════════════════════════════
```
