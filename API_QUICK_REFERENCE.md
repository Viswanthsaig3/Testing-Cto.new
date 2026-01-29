# SimilarBrains API - Quick Reference

## Base URL
```
http://localhost:3000/api
```

## Authentication

All endpoints (except signup/login) require JWT token in Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Endpoints Summary

### Authentication (`/auth`)
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login with email/password
- `POST /auth/google` - Login with Google OAuth
- `POST /auth/logout` - Logout
- `GET /auth/me` - Get current user info

### Brain Profile (`/brain`)
- `POST /brain/scan` - Create/update brain profile with embeddings
- `GET /brain/profile` - Get my profile
- `GET /brain/profile/:userId` - Get profile by user ID
- `PUT /brain/profile` - Update my profile
- `DELETE /brain/profile` - Delete my profile

### Radar Matching (`/radar`)
- `GET /radar?limit=5` - Get top matches (daily limit: 5)
- `GET /radar/matches?status=PENDING` - Get all connections
- `POST /radar/connect` - Create connection request
- `PUT /radar/connections/:id/accept` - Accept connection
- `PUT /radar/connections/:id/reject` - Reject connection

### Brain Vault (`/brain-vault`)
- `POST /brain-vault` - Create vault entry (with AI transformation)
- `GET /brain-vault?includePublic=false` - Get my entries
- `GET /brain-vault/broadcasted` - Get public broadcasted entries
- `GET /brain-vault/:id` - Get entry by ID
- `PUT /brain-vault/:id` - Update entry
- `DELETE /brain-vault/:id` - Delete entry
- `POST /brain-vault/:id/broadcast` - Toggle broadcast status

### AI Co-Founder (`/ai`)
- `POST /ai/think` - Get AI response from specific persona
- `POST /ai/think/all-perspectives` - Get all persona responses
- `POST /ai/generate-embedding` - Generate text embedding

**Available Personas:** `founder`, `engineer`, `marketer`, `researcher`

### Spark Connections (`/spark`)
- `POST /spark` - Create spark (connection request)
- `GET /spark/incoming` - Get incoming sparks
- `GET /spark/outgoing` - Get outgoing sparks
- `GET /spark/:id` - Get spark by ID
- `POST /spark/:id/accept` - Accept spark (creates connection)
- `POST /spark/:id/decline` - Decline spark

### Chat (`/chat`)
- `POST /chat` - Create new chat
- `GET /chat` - Get all my chats
- `GET /chat/:id` - Get chat by ID
- `GET /chat/:id/messages?page=1&limit=50` - Get chat messages
- `POST /chat/:id/messages` - Send message
- `PUT /chat/:id/read` - Mark as read
- `GET /chat/unread/count` - Get unread message count
- `POST /chat/:id/members` - Add member to chat
- `DELETE /chat/:id/members/:memberId` - Remove member

**WebSocket Events:**
- Client → Server: `join:chat`, `leave:chat`, `send:message`, `typing:start`, `typing:stop`
- Server → Client: `new:message`, `user:typing`, `unread:count`, `user:online`, `user:offline`

### Brainstorm (`/brainstorm`)
- `POST /brainstorm` - Create brainstorm session
- `GET /brainstorm` - Get my brainstorms
- `GET /brainstorm/:id` - Get brainstorm by ID
- `POST /brainstorm/:id/join` - Join brainstorm
- `POST /brainstorm/:id/leave` - Leave brainstorm
- `POST /brainstorm/:id/invite` - Invite users
- `POST /brainstorm/:id/auto-invite` - Auto-invite similar users via radar
- `POST /brainstorm/:id/convert-to-team` - Convert to persistent team
- `DELETE /brainstorm/:id` - Delete brainstorm

### Team (`/team`)
- `POST /team` - Create team
- `GET /team` - Get my teams
- `GET /team/:id` - Get team by ID
- `PUT /team/:id` - Update team
- `POST /team/:id/members` - Add member
- `DELETE /team/:id/members/:memberId` - Remove member
- `PUT /team/:id/members/:memberId/role` - Update member role
- `DELETE /team/:id` - Delete team

**Roles:** `owner`, `admin`, `member`

### Admin (Requires ADMIN or CURATOR role) (`/admin`)
- `POST /admin/manual-match` - Create manual match
- `POST /admin/validate-match/:id` - Validate match (accept/reject)
- `GET /admin/pending-matches` - Get all pending matches
- `GET /admin/curated-matches` - Get all curated matches
- `POST /admin/bulk-matches` - Create multiple matches
- `POST /admin/curate-matches` - Curate matches for specific user
- `GET /admin/users/:userId/matches` - Get user match history
- `GET /admin/stats` - Get matching statistics
- `GET /admin/users?page=1&limit=50` - Get all users

## Response Format

### Success Response
```json
{
  "data": { ... },
  "success": true
}
```

### Error Response
```json
{
  "statusCode": 400,
  "message": "Error message",
  "error": "Bad Request",
  "path": "/api/endpoint",
  "timestamp": "2024-01-29T00:00:00.000Z"
}
```

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/expired token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (resource already exists)
- `422` - Unprocessable Entity
- `500` - Internal Server Error

## Enums

### BrainType
- `VISIONARY`
- `BUILDER`
- `HUSTLER`
- `RESEARCHER`
- `CREATIVE`

### MatchStatus
- `PENDING`
- `ACCEPTED`
- `REJECTED`
- `EXPIRED`

### SparkStatus
- `PENDING`
- `ACCEPTED`
- `DECLINED`

### MessageType
- `TEXT`
- `SYSTEM`

### UserRole
- `USER`
- `ADMIN`
- `CURATOR`

## Common Query Parameters

### Pagination
```
?page=1&limit=20
```

### Filtering
```
?status=ACCEPTED
?includePublic=true
```

## Matching Algorithm

**Final Score = 0.6 × Semantic Similarity + 0.2 × Vibe Alignment + 0.2 × Complementary Skills**

- **Semantic Similarity**: Cosine similarity of OpenAI embeddings
- **Vibe Alignment**: Difference in vibe scores (1-10 scale)
- **Complementary Skills**: Balance of shared and unique skills

## Rate Limits

- Daily Radar matches: 5 per user
- Message pagination: max 100 per page
- Default pagination: 20 items per page

## WebSocket Connection

```javascript
const socket = io('http://localhost:3000', {
  query: { userId: 'your-user-id' }
});
```

## Full Documentation

Complete API documentation available at:
```
http://localhost:3000/api/docs
```

## Quick Examples

### 1. User Registration
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### 3. Brain Scan
```bash
curl -X POST http://localhost:3000/api/brain/scan \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "brainType": "VISIONARY",
    "obsession": "Building AI tools",
    "problem": "Startups need better data insights",
    "skills": ["TypeScript", "Python", "ML"],
    "vibeLogic": 7,
    "vibeSolo": 4,
    "vibeTheory": 8
  }'
```

### 4. Get Radar Matches
```bash
curl -X GET http://localhost:3000/api/radar?limit=5 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 5. Ask AI Co-Founder
```bash
curl -X POST http://localhost:3000/api/ai/think \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "problem": "How can I validate my startup idea?",
    "persona": "founder"
  }'
```
