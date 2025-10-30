# 🚀 MongoDB Setup & Quick Start Guide

## ✅ MongoDB is Now Configured!

Your application has been converted to use **MongoDB** instead of PostgreSQL.

---

## 📋 What Changed?

- ✅ **Database**: PostgreSQL → MongoDB
- ✅ **Schema**: Updated to use MongoDB ObjectId (@db.ObjectId)
- ✅ **Connection**: Changed from `postgresql://` to `mongodb://`
- ✅ **Migrations**: Changed from `prisma migrate` to `prisma db push`
- ✅ **Unique Constraints**: Updated for MongoDB compatibility

---

## 🗄️ MongoDB Setup Options

### Option 1: Local MongoDB (Recommended for Development)

#### Install MongoDB

**Windows:**
```powershell
# Download MongoDB Community Server from:
# https://www.mongodb.com/try/download/community

# Or use Chocolatey:
choco install mongodb

# Start MongoDB service:
net start MongoDB
```

**Check if running:**
```powershell
mongosh --eval "db.version()"
```

#### Connection String:
```env
DATABASE_URL="mongodb://localhost:27017/projectmanagement"
```

---

### Option 2: MongoDB Atlas (Cloud - Free Tier)

1. **Create Account**: https://www.mongodb.com/cloud/atlas/register
2. **Create Free Cluster** (M0 - Free forever)
3. **Database Access**: Create a database user
4. **Network Access**: Add your IP (or 0.0.0.0/0 for development)
5. **Get Connection String**: Click "Connect" → "Connect your application"

#### Connection String:
```env
DATABASE_URL="mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/projectmanagement?retryWrites=true&w=majority"
```

⚠️ Replace:
- `username` with your database username
- `password` with your database password
- `cluster0.xxxxx` with your actual cluster address

---

## 🚀 Quick Start (4 Steps)

### 1. Update .env
```env
# .env file
DATABASE_URL="mongodb://localhost:27017/projectmanagement"
# OR for MongoDB Atlas:
# DATABASE_URL="mongodb+srv://user:pass@cluster.mongodb.net/projectmanagement"
```

### 2. Generate Prisma Client
```powershell
npm run prisma:generate
```

### 3. Push Schema to Database
```powershell
# This creates collections in MongoDB (no migrations needed!)
npm run prisma:push
```

### 4. Seed Sample Data (Optional)
```powershell
npm run prisma:seed
```

---

## 🎯 Start the Application

**Terminal 1 - Backend:**
```powershell
npm run server:dev
```

**Terminal 2 - Frontend:**
```powershell
npm run dev
```

Visit: **http://localhost:5173**

---

## 🔑 Test Credentials (After Seeding)

**Email:** john@example.com  
**Password:** password123

---

## 📊 View Your Data

### Prisma Studio (GUI for MongoDB)
```powershell
npm run prisma:studio
```
Opens at: http://localhost:5555

### MongoDB Compass (Official MongoDB GUI)
- Download: https://www.mongodb.com/products/compass
- Connect to: `mongodb://localhost:27017`

### mongosh (MongoDB Shell)
```powershell
mongosh
use projectmanagement
db.users.find().pretty()
db.workspaces.find().pretty()
```

---

## 🆚 MongoDB vs PostgreSQL Differences

| Feature | PostgreSQL | MongoDB |
|---------|-----------|---------|
| **Type** | Relational (SQL) | Document (NoSQL) |
| **IDs** | UUID/Serial | ObjectId (24-char hex) |
| **Schema** | Strict tables | Flexible documents |
| **Migrations** | `prisma migrate` | `prisma db push` |
| **Queries** | JOIN statements | Nested documents |
| **Relations** | Foreign keys | References |

---

## 📦 MongoDB Commands

```powershell
# Generate Prisma Client
npm run prisma:generate

# Push schema changes to database (like migrations)
npm run prisma:push

# Open database GUI
npm run prisma:studio

# Seed database
npm run prisma:seed

# Start development server
npm run server:dev
```

---

## 🔧 Updated Prisma Schema

Key changes for MongoDB:

```prisma
// Old (PostgreSQL)
id String @id @default(uuid())

// New (MongoDB)
id String @id @default(auto()) @map("_id") @db.ObjectId

// Unique constraints changed from:
@@unique([userId, workspaceId])

// To use findFirst() instead of findUnique()
// in controllers for compound queries
```

---

## ⚠️ Troubleshooting

### MongoDB not running?
```powershell
# Windows - Start MongoDB service
net start MongoDB

# Check status
Get-Service MongoDB
```

### Connection refused?
- Check MongoDB is running: `mongosh`
- Verify DATABASE_URL in `.env`
- For Atlas: Check IP whitelist and credentials

### Schema sync issues?
```powershell
# Force push schema
npm run prisma:push -- --force-reset
```

### Can't connect to MongoDB Atlas?
1. Check your IP is whitelisted
2. Verify username/password
3. Check connection string format
4. Try allowing access from anywhere (0.0.0.0/0)

---

## 🎓 Learn More

- **MongoDB Docs**: https://www.mongodb.com/docs/
- **Prisma + MongoDB**: https://www.prisma.io/docs/concepts/database-connectors/mongodb
- **MongoDB University**: https://university.mongodb.com/ (Free courses!)

---

## ✨ Benefits of MongoDB

- ✅ **Flexible Schema**: Easy to add new fields
- ✅ **No Migrations**: Use `prisma db push` instead
- ✅ **Scalability**: Horizontal scaling built-in
- ✅ **JSON-like**: Native JSON document storage
- ✅ **Fast Development**: Quick prototyping
- ✅ **Free Tier**: MongoDB Atlas free forever (M0)

---

## 🔄 Switch Back to PostgreSQL?

If you want to switch back:

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. Update `.env`:
   ```env
   DATABASE_URL="postgresql://user:pass@localhost:5432/dbname"
   ```

3. Update IDs back to UUID:
   ```prisma
   id String @id @default(uuid())
   ```

4. Run migrations:
   ```powershell
   npm run prisma:migrate
   ```

---

**🎉 Your application is now running on MongoDB!**
