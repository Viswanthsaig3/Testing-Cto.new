# SimilarBrains Backend - Setup Guide

This guide will help you set up the SimilarBrains Phase 1 backend from scratch.

## Prerequisites

- Node.js 18+ (https://nodejs.org)
- PostgreSQL 14+ (https://www.postgresql.org/download/)
- npm or yarn
- OpenAI API key (https://platform.openai.com/api-keys)
- (Optional) Google Cloud project for OAuth

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: PostgreSQL Database Setup

### Option A: Using Docker (Recommended)

```bash
# Start PostgreSQL with pgvector
docker run --name similarbrains-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=similarbrains \
  -p 5432:5432 \
  -d pgvector/pgvector:pg16

# Verify pgvector is enabled
docker exec -it similarbrains-db psql -U postgres -d similarbrains -c "CREATE EXTENSION IF NOT EXISTS vector;"
```

### Option B: Local PostgreSQL Installation

1. Install PostgreSQL 14+
2. Enable pgvector extension:
   ```bash
   # Download and compile pgvector
   git clone --branch v0.5.1 https://github.com/pgvector/pgvector.git
   cd pgvector
   make
   make install # may need sudo
   
   # Enable extension
   psql -U postgres -d postgres -c "CREATE DATABASE similarbrains;"
   psql -U postgres -d similarbrains -c "CREATE EXTENSION IF NOT EXISTS vector;"
   ```

## Step 3: Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and configure the following variables:

```env
# Database (update with your credentials)
DATABASE_URL="postgresql://postgres:password@localhost:5432/similarbrains?schema=public"

# JWT (generate a strong random string)
JWT_SECRET="your-secure-random-secret-key-here"
JWT_EXPIRES_IN="7d"

# OpenAI (get from https://platform.openai.com/api-keys)
OPENAI_API_KEY="sk-your-openai-api-key"

# Application
PORT=3000
NODE_ENV="development"
FRONTEND_URL="http://localhost:3001"
```

### Generate JWT Secret

```bash
# Linux/Mac
openssl rand -base64 32

# Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

## Step 4: Database Migrations

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init
```

This will create all the required tables and indexes.

## Step 5: Verify Database Setup

Optional: Browse your database

```bash
npx prisma studio
```

This will open a web interface at `http://localhost:5555`

## Step 6: Start the Application

Development mode with hot reload:

```bash
npm run start:dev
```

You should see:

```
[Nest] xxxx INFO  [NestFactory] Starting Nest application...
[Nest] xxxx INFO  [InstanceLoader] PrismaModule dependencies initialized +5ms
...
🚀 Application is running on: http://localhost:3000
📚 API Documentation: http://localhost:3000/api/docs
```

## Step 7: Test the API

### Test Authentication

```bash
# Sign up a new user
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Test Brain Scan

```bash
# Get JWT token from login response first
curl -X POST http://localhost:3000/api/brain/scan \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "brainType": "VISIONARY",
    "obsession": "Building AI tools for startups",
    "problem": "Startups struggle with data analysis",
    "skills": ["TypeScript", "Python", "Machine Learning"],
    "vibeLogic": 7,
    "vibeSolo": 4,
    "vibeTheory": 8
  }'
```

### Visit Swagger Documentation

Open your browser at:
```
http://localhost:3000/api/docs
```

## Step 8: Create an Admin User

To use admin endpoints, you need to create an admin user:

```bash
# Connect to PostgreSQL
psql -U postgres -d similarbrains

# Update a user to be admin
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

Or use Prisma Studio:
```bash
npx prisma studio
# Navigate to Users table
# Change role field to 'ADMIN'
```

## Step 9: Create Multiple Test Users

For testing the matching system, create multiple users with different brain profiles:

```bash
# User 1 - Visionary
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "user1@example.com", "password": "pass123", "name": "User One"}'

# User 2 - Builder
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "user2@example.com", "password": "pass123", "name": "User Two"}'

# User 3 - Hustler
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "user3@example.com", "password": "pass123", "name": "User Three"}'
```

Then perform brain scans for each user.

## Troubleshooting

### Database Connection Error

```
Error: Can't reach database server
```

**Solution:**
1. Check if PostgreSQL is running:
   ```bash
   # Docker
   docker ps | grep similarbrains-db
   
   # Local
   pg_isready
   ```
2. Verify DATABASE_URL in `.env`
3. Check firewall settings

### pgvector Extension Error

```
Error: type "vector" does not exist
```

**Solution:**
```sql
-- Connect to database
psql -U postgres -d similarbrains

-- Enable extension
CREATE EXTENSION IF NOT EXISTS vector;
```

### OpenAI API Error

```
Error: Incorrect API key provided
```

**Solution:**
1. Verify OPENAI_API_KEY in `.env`
2. Check your OpenAI account has credits
3. Ensure you're using the correct key (not the org key)

### Migration Failed

```
Error: P3006 - Migration failed
```

**Solution:**
```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Or manually resolve and re-run
npx prisma migrate resolve --applied "migration_name"
```

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use a different port in .env
PORT=3001
```

## Production Deployment

### Build for Production

```bash
npm run build
```

### Run Production Build

```bash
npm run start:prod
```

### Environment Checklist for Production

- [ ] Set strong JWT_SECRET
- [ ] Set NODE_ENV=production
- [ ] Configure production DATABASE_URL
- [ ] Set FRONTEND_URL to actual frontend domain
- [ ] Enable HTTPS
- [ ] Configure backup strategy
- [ ] Set up monitoring
- [ ] Configure rate limiting
- [ ] Enable security headers

### Database Migration in Production

```bash
npx prisma migrate deploy
npx prisma generate
```

## Next Steps

1. **Read the [README.md](README.md)** for full API documentation
2. **Test all endpoints** using Swagger or Postman
3. **Set up monitoring** (e.g., Sentry, New Relic)
4. **Configure CI/CD** for automated deployments
5. **Add unit tests** for critical business logic
6. **Set up Redis** for caching (optional)

## Support

For issues or questions:
- Check the [README.md](README.md) for API documentation
- Review Prisma logs for database issues
- Check application logs for runtime errors
- Open an issue on the GitHub repository

---

Happy coding! 🚀
