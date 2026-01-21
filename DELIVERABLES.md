# TikTok Live Chat System - Deliverables

## 1. Modified Files
### Frontend
- **`frontend/src/pages/Live.jsx`**:
  - Integrated `SocketContext`.
  - Added real-time chat logic (join/leave rooms).
  - Added message sending and receiving.
  - Added gift sending logic.
  - Implemented chat history fetching on join.
  - Optimized memory (limited to 200 messages).

### Backend
- **`backend/socket/index.js`**: Changed to include Live Stream specific events (`live:join`, `live:message`, etc.).
- **`backend/controllers/liveController.js`**: Added `getLiveChatHistory`.
- **`backend/routes/liveRoutes.js`**: Added GET `/:id/chat` route.
- **`backend/models/LiveMessage.js`**: New model for storing chat history.

## 2. API & Socket Documentation

### Socket Events
| Event | Direction | Data | Description |
|-------|-----------|------|-------------|
| `live:join` | Client -> Server | `{ liveId }` | User joins a live stream room. |
| `live:leave` | Client -> Server | `{ liveId }` | User leaves the room. |
| `live:message` | Client -> Server | `{ liveId, text }` | User sends a text message. |
| `live:message` | Server -> Client | `{ _id, user, text, type }` | Broadcasted message to all in room. |
| `live:gift` | Client -> Server | `{ liveId, giftName }` | User sends a gift. |
| `live:viewer_update`| Server -> Client | `{ viewers }` | New viewer count. |

### REST API
- **GET** `/api/v1/live/:id/chat`
  - Returns last 50 messages for the stream.
  - **Response**: `[ { _id, text, user: {...}, ... } ]`

## 3. How to Run
1. **Backend**:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   *Ensure MongoDB is running.*

2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## 4. Scaling Considerations
- **Redis Adapter**: Uncomment key sections in `socket/index.js` and use `@socket.io/redis-adapter` for multi-server broadcasting.
- **DB Sharding**: `LiveMessage` collection should be indexed by `liveStream` and `createdAt` for fast reads. Consider moving old messages to cold storage.
