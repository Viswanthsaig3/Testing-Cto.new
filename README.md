# SimilarBrains Backend - Phase 1 (Concierge Era)

A comprehensive backend API for the SimilarBrains platform - an intelligent matching system connecting founders, builders, and innovators based on brain compatibility and complementary skills.

## 🚀 Features

### Core Functionality
- **Authentication** - Email/Password and Google OAuth with JWT
- **Brain Profiles** - Capture user obsessions, problems, skills, and vibe indicators
- **Radar Matching** - AI-powered matching using vector similarity and vibe alignment
- **Brain Vault** - Store and transform ideas with AI
- **AI Co-Founder** - Get perspectives from Founder, Engineer, Marketer, and Researcher personas
- **Spark Connections** - Initiate and manage connection requests
- **Real-time Chat** - WebSocket-based messaging with Socket.IO
- **Brainstorms** - 24-hour ephemeral sessions with auto-invite
- **Teams** - Convert brainstorms to persistent micro-teams
- **Admin Panel** - Manual matching and curation tools

## 🛠 Tech Stack

- **Framework**: NestJS (Node.js)
- **Database**: PostgreSQL with pgvector extension
- **ORM**: Prisma
- **AI**: OpenAI API (embeddings + GPT-4)
- **Real-time**: Socket.IO
- **Auth**: JWT with Passport
- **Validation**: class-validator
- **Docs**: Swagger/OpenAPI

## 📋 Prerequisites

- Node.js 18+
- PostgreSQL 14+ with pgvector extension
- OpenAI API key
- (Optional) Google OAuth credentials

## 🏗 Installation

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Required environment variables:

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/similarbrains?schema=public"

# JWT
JWT_SECRET="your-secret-key-here"
JWT_EXPIRES_IN="7d"

# OpenAI
OPENAI_API_KEY="sk-your-openai-key"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="your-client-id"
GOOGLE_CLIENT_SECRET="your-client-secret"
GOOGLE_CALLBACK_URL="http://localhost:3000/auth/google/callback"

# Application
PORT=3000
NODE_ENV="development"
FRONTEND_URL="http://localhost:3001"
```

### 3. Database Setup

Enable pgvector extension in PostgreSQL:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

Run Prisma migrations:

```bash
npx prisma migrate dev --name init
```

Generate Prisma client:

```bash
npx prisma generate
```

### 4. Start the Application

Development mode:
```bash
npm run start:dev
```

Production mode:
```bash
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`

API documentation (Swagger):
`http://localhost:3000/api/docs`

## 📚 API Documentation

### Authentication (`/api/auth`)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/auth/signup` | POST | Register new user |
| `/auth/login` | POST | Login with email/password |
| `/auth/google` | POST | Login with Google OAuth |
| `/auth/logout` | POST | Logout (requires auth) |
| `/auth/me` | GET | Get current user info |

**Example: Signup**
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "name": "John Doe"
  }'
```

**Example: Login**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

### Brain Profile (`/api/brain`)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/brain/scan` | POST | Perform brain scan & generate embeddings |
| `/brain/profile` | GET | Get current user profile |
| `/brain/profile/:userId` | GET | Get profile by user ID |
| `/brain/profile` | PUT | Update profile |
| `/brain/profile` | DELETE | Delete profile |

**Example: Brain Scan**
```bash
curl -X POST http://localhost:3000/api/brain/scan \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "brainType": "VISIONARY",
    "obsession": "Building AI tools for creators",
    "problem": "Startups struggle with data analysis",
    "skills": ["TypeScript", "Python", "ML", "Design"],
    "vibeLogic": 7,
    "vibeSolo": 4,
    "vibeTheory": 8
  }'
```

### Radar Matching (`/api/radar`)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/radar` | GET | Get radar matches (top 5) |
| `/radar/matches` | GET | Get all connections |
| `/radar/connect` | POST | Create connection request |
| `/radar/connections/:id/accept` | PUT | Accept connection |
| `/radar/connections/:id/reject` | PUT | Reject connection |

**Example: Get Radar Matches**
```bash
curl -X GET http://localhost:3000/api/radar?limit=5 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response Example:**
```json
{
  "data": [
    {
      "userId": "uuid",
      "name": "Jane Smith",
      "avatar": null,
      "brainType": "BUILDER",
      "obsession": "Building developer tools",
      "problem": "API integration is too complex",
      "skills": ["React", "Node.js", "GraphQL"],
      "similarityScore": 0.85,
      "explanation": {
        "semantic": "Strong shared interests and problem areas",
        "vibe": "Very compatible working styles",
        "skills": "Some common ground: TypeScript, Design",
        "overall": "Based on 85% semantic similarity, 78% vibe alignment, and skill analysis."
      }
    }
  ]
}
```

### Brain Vault (`/api/brain-vault`)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/brain-vault` | POST | Create vault entry |
| `/brain-vault` | GET | Get user entries |
| `/brain-vault/:id` | GET | Get entry by ID |
| `/brain-vault/:id` | PUT | Update entry |
| `/brain-vault/:id` | DELETE | Delete entry |
| `/brain-vault/:id/broadcast` | POST | Toggle broadcast |

**Example: Create Vault Entry**
```bash
curl -X POST http://localhost:3000/api/brain-vault \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "rawIdea": "AI-powered expense tracker for freelancers that automatically categorizes expenses and finds tax deductions",
    "broadcastFlag": false,
    "isPublic": false
  }'
```

### AI Co-Founder (`/api/ai`)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/ai/think` | POST | Get AI thinking partner response |
| `/ai/think/all-perspectives` | POST | Get all persona responses |
| `/ai/generate-embedding` | POST | Generate text embedding |

**Example: Ask AI Co-Founder**
```bash
curl -X POST http://localhost:3000/api/ai/think \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "problem": "How can I validate my startup idea quickly?",
    "persona": "founder",
    "context": "Building a B2B SaaS for small businesses"
  }'
```

**Example: Get All Perspectives**
```bash
curl -X POST http://localhost:3000/api/ai/think/all-perspectives \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "problem": "Should I raise VC funding or bootstrap?"
  }'
```

### Spark Connections (`/api/spark`)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/spark` | POST | Create spark (connection request) |
| `/spark/incoming` | GET | Get incoming sparks |
| `/spark/outgoing` | GET | Get outgoing sparks |
| `/spark/:id` | GET | Get spark by ID |
| `/spark/:id/accept` | POST | Accept spark |
| `/spark/:id/decline` | POST | Decline spark |

**Example: Create Spark**
```bash
curl -X POST http://localhost:3000/api/spark \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "toUserId": "target-user-uuid",
    "message": "Hey! I saw your profile and would love to connect about AI projects.",
    "context": {
      "source": "radar",
      "radarScore": 0.85
    }
  }'
```

### Chat (`/api/chat`)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/chat` | POST | Create new chat |
| `/chat` | GET | Get all chats |
| `/chat/:id` | GET | Get chat by ID |
| `/chat/:id/messages` | GET | Get chat messages |
| `/chat/:id/messages` | POST | Send message |
| `/chat/:id/read` | PUT | Mark as read |
| `/chat/unread/count` | GET | Get unread count |

#### WebSocket Events

Connect to `ws://localhost:3000` with query parameter `userId=YOUR_USER_ID`

**Client Events:**
- `join:chat` - Join a chat room
- `leave:chat` - Leave a chat room
- `send:message` - Send a message
- `typing:start` - Start typing indicator
- `typing:stop` - Stop typing indicator

**Server Events:**
- `new:message` - New message received
- `user:typing` - User typing status
- `unread:count` - Updated unread count
- `user:online` - User came online
- `user:offline` - User went offline

**Example Socket.IO Usage:**
```javascript
const socket = io('http://localhost:3000', {
  query: { userId: 'your-user-id' }
});

// Join a chat
socket.emit('join:chat', { chatId: 'chat-uuid', userId: 'your-user-id' });

// Send a message
socket.emit('send:message', {
  chatId: 'chat-uuid',
  userId: 'your-user-id',
  dto: {
    content: 'Hello there!',
    type: 'TEXT'
  }
});

// Listen for new messages
socket.on('new:message', (message) => {
  console.log('New message:', message);
});
```

### Brainstorm (`/api/brainstorm`)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/brainstorm` | POST | Create brainstorm |
| `/brainstorm` | GET | Get my brainstorms |
| `/brainstorm/:id` | GET | Get brainstorm by ID |
| `/brainstorm/:id/join` | POST | Join brainstorm |
| `/brainstorm/:id/leave` | POST | Leave brainstorm |
| `/brainstorm/:id/invite` | POST | Invite users |
| `/brainstorm/:id/auto-invite` | POST | Auto-invite similar users |
| `/brainstorm/:id/convert-to-team` | POST | Convert to team |
| `/brainstorm/:id` | DELETE | Delete brainstorm |

**Example: Create Brainstorm**
```bash
curl -X POST http://localhost:3000/api/brainstorm \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "topic": "AI-powered healthcare diagnostics",
    "description": "Exploring ways to use AI in early disease detection",
    "endsAt": "2024-01-30T24:00:00Z",
    "memberIds": ["user-uuid-1", "user-uuid-2"]
  }'
```

### Team (`/api/team`)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/team` | POST | Create team |
| `/team` | GET | Get my teams |
| `/team/:id` | GET | Get team by ID |
| `/team/:id` | PUT | Update team |
| `/team/:id/members` | POST | Add member |
| `/team/:id/members/:memberId` | DELETE | Remove member |
| `/team/:id/members/:memberId/role` | PUT | Update member role |
| `/team/:id` | DELETE | Delete team |

### Admin (`/api/admin`) - Requires ADMIN or CURATOR role

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/admin/manual-match` | POST | Create manual match |
| `/admin/validate-match/:id` | POST | Validate match |
| `/admin/pending-matches` | GET | Get pending matches |
| `/admin/curated-matches` | GET | Get curated matches |
| `/admin/bulk-matches` | POST | Create bulk matches |
| `/admin/curate-matches` | POST | Curate matches for user |
| `/admin/users/:userId/matches` | GET | Get user match history |
| `/admin/stats` | GET | Get matching stats |
| `/admin/users` | GET | Get all users |

**Example: Manual Match**
```bash
curl -X POST http://localhost:3000/api/admin/manual-match \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN" \
  -d '{
    "fromUserId": "user-1-uuid",
    "toUserId": "user-2-uuid",
    "similarityScore": 0.8,
    "matchExplanation": {
      "semantic": "Great technical fit",
      "vibe": "Similar working styles",
      "skills": "Complementary skills",
      "overall": "Strong overall match"
    },
    "notes": "Both interested in AI/ML"
  }'
```

## 🧠 Matching Algorithm

The Radar matching system uses a weighted scoring algorithm:

**Final Score = 0.6 × Semantic Similarity + 0.2 × Vibe Alignment + 0.2 × Complementary Skills**

- **Semantic Similarity (60%)**: Cosine similarity of brain embeddings generated by OpenAI
- **Vibe Alignment (20%)**: Difference in vibe scores (Logic, Solo, Theory)
- **Complementary Skills (20%)**: Balance between shared and unique skills

### Quality Score Calculation

Brain profiles are scored based on completeness:
- Obsession description (>20 chars): +10%
- Problem description (>20 chars): +10%
- 3+ skills: +15%
- 5+ skills: +10%
- Average vibe score: +up to 5%

## 🗃 Database Schema

### Core Tables
- `users` - User accounts and authentication
- `brain_profiles` - User personality and skills
- `brain_vectors` - Embeddings for similarity matching
- `brain_vault_entries` - Stored ideas with AI transformations

### Connections
- `connections` - Accepted/rejected connections
- `sparks` - Pending connection requests

### Collaboration
- `chats` - Conversation rooms
- `messages` - Chat messages
- `brainstorms` - Ephemeral sessions
- `teams` - Persistent micro-teams

## 🔐 Security

- JWT-based authentication
- Role-based access control (USER, ADMIN, CURATOR)
- Password hashing with bcrypt
- Request validation with class-validator
- CORS configuration

## 🧪 Testing

Run tests:
```bash
npm test
```

Run with coverage:
```bash
npm run test:cov
```

## 📊 Monitoring & Debugging

### View Database with Prisma Studio
```bash
npx prisma studio
```

### View Logs
The application logs to console with the following levels:
- Database operations
- Authentication events
- Matching calculations
- Error tracking

## 🚀 Deployment

### Production Build
```bash
npm run build
npm run start:prod
```

### Environment Variables for Production
- Set strong `JWT_SECRET`
- Configure production `DATABASE_URL`
- Set `NODE_ENV=production`
- Configure CORS `FRONTEND_URL`

### Database Migration in Production
```bash
npx prisma migrate deploy
npx prisma generate
```

## 📝 Project Structure

```
src/
├── admin/              # Admin & curation endpoints
├── ai/                 # OpenAI integration
├── auth/               # Authentication (JWT, OAuth)
├── brain/              # Brain profiles & scans
├── brainstorm/         # Brainstorm sessions
├── chat/               # Real-time messaging
├── common/             # Shared utilities (guards, decorators)
├── prisma/             # Database client
├── radar/              # Matching engine
├── spark/              # Connection requests
├── team/               # Team management
├── vault/              # Brain vault
├── app.module.ts       # Root module
└── main.ts             # Application entry point
```

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Ensure tests pass
4. Submit a pull request

## 📄 License

ISC

## 🆘 Support

For issues and questions, please open an issue on the repository.

---

Built with ❤️ using NestJS
