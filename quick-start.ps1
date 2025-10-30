# Quick Start Script for MongoDB
# Run this after setting up MongoDB

Write-Host "🚀 Project Management App - Quick Start (MongoDB)" -ForegroundColor Cyan
Write-Host "==================================================`n" -ForegroundColor Cyan

# Check if .env exists
if (!(Test-Path ".env")) {
    Write-Host "❌ .env file not found!" -ForegroundColor Red
    Write-Host "Please create .env file with your MongoDB connection string" -ForegroundColor Yellow
    Write-Host "Example: DATABASE_URL=`"mongodb://localhost:27017/projectmanagement`"" -ForegroundColor White
    exit 1
}

Write-Host "✅ .env file found" -ForegroundColor Green

# Check if MongoDB is running (local)
$mongoRunning = $false
try {
    $mongoProcess = Get-Process -Name mongod -ErrorAction SilentlyContinue
    if ($mongoProcess) {
        $mongoRunning = $true
        Write-Host "✅ MongoDB is running locally" -ForegroundColor Green
    }
} catch {
    # Ignore error
}

if (!$mongoRunning) {
    Write-Host "⚠️  MongoDB not detected locally (might be using Atlas)" -ForegroundColor Yellow
}

# Generate Prisma Client
Write-Host "`n📦 Generating Prisma Client..." -ForegroundColor Yellow
npm run prisma:generate

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to generate Prisma Client" -ForegroundColor Red
    exit 1
}

# Push schema to MongoDB (no migrations needed!)
Write-Host "`n🗄️  Pushing schema to MongoDB..." -ForegroundColor Yellow
npm run prisma:push

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to push schema to MongoDB" -ForegroundColor Red
    Write-Host "Make sure MongoDB is running and DATABASE_URL is correct" -ForegroundColor Yellow
    Write-Host "`nFor local MongoDB: mongodb://localhost:27017/projectmanagement" -ForegroundColor White
    Write-Host "For MongoDB Atlas: mongodb+srv://user:pass@cluster.mongodb.net/projectmanagement" -ForegroundColor White
    exit 1
}

# Seed database
Write-Host "`n🌱 Seeding database with sample data..." -ForegroundColor Yellow
npm run prisma:seed

Write-Host "`n✅ Setup complete!" -ForegroundColor Green
Write-Host "`n📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Start backend:  npm run server:dev" -ForegroundColor White
Write-Host "2. Start frontend: npm run dev (in new terminal)" -ForegroundColor White
Write-Host "3. Visit: http://localhost:5173" -ForegroundColor White
Write-Host "`n🔑 Login credentials:" -ForegroundColor Cyan
Write-Host "Email: john@example.com" -ForegroundColor White
Write-Host "Password: password123" -ForegroundColor White
Write-Host "`n💡 Tip: Run 'npm run prisma:studio' to view your MongoDB data!" -ForegroundColor Yellow
Write-Host "`n🎉 Happy coding!" -ForegroundColor Green
