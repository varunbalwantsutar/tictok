# Backend API Specification & Database Design

This document outlines the backend architecture, API endpoints, and database schema required to replace the hardcoded data in the frontend application.

## 1. Overview
The backend will be built using **Node.js (Express.js)** and **MongoDB**. It will provide RESTful APIs for user management, video posts, interaction (likes/comments), messaging, live streaming metadata, and virtual currency (coins).

**Base URL:** `/api/v1`

## 2. Authentication
*   **Method:** JWT (JSON Web Tokens).
*   **Flow:** Login returns a `token` which must be included in the `Authorization` header (`Bearer <token>`) for protected routes.
*   **Security:** Passwords hashed using `bcryptjs`.

## 3. Database Schema (MongoDB)

### 3.1 Users Collection
Stores user profile information, authentication credentials, and social graph stats.
```json
{
  "_id": "ObjectId",
  "username": "String (unique, index)",
  "name": "String",
  "email": "String (unique, select: false)",
  "password": "String (select: false)",
  "avatar": "String (URL)",
  "bio": "String",
  "followersCount": "Number",
  "followingCount": "Number",
  "likesCount": "Number",
  "coins": "Number (default: 0)",
  "createdAt": "Date"
}
```

### 3.2 Posts Collection
Stores short-form video content details.
```json
{
  "_id": "ObjectId",
  "user": "ObjectId (ref: Users)",
  "videoUrl": "String (URL)",
  "thumbnailUrl": "String (URL)",
  "description": "String",
  "song": "String",
  "likes": ["ObjectId (ref: Users)"],
  "sharesCount": "Number",
  "commentsCount": "Number",
  "tags": ["String"],
  "createdAt": "Date"
}
```

### 3.3 Comments Collection
Stores comments on posts.
```json
{
  "_id": "ObjectId",
  "post": "ObjectId (ref: Posts)",
  "user": "ObjectId (ref: Users)",
  "text": "String",
  "createdAt": "Date"
}
```

### 3.4 Conversations Collection
Stores metadata for direct message threads.
```json
{
  "_id": "ObjectId",
  "participants": ["ObjectId (ref: Users)"],
  "lastMessage": "String",
  "lastMessageAt": "Date",
  "unreadCount": "Number"
}
```

### 3.5 Messages Collection
Stores individual direct messages.
```json
{
  "_id": "ObjectId",
  "conversationId": "ObjectId (ref: Conversations)",
  "sender": "ObjectId (ref: Users)",
  "text": "String",
  "createdAt": "Date"
}
```

### 3.6 LiveStreams Collection
Stores active live stream metadata.
```json
{
  "_id": "ObjectId",
  "user": "ObjectId (ref: Users)",
  "title": "String",
  "thumbnailUrl": "String",
  "viewers": "Number",
  "status": "String (enum: ['live', 'ended'])",
  "category": "String",
  "startedAt": "Date"
}
```

## 4. API Endpoints

### 4.1 Auth
*   **POST** `/auth/register`
    *   Body: `{ username, email, password, name }`
    *   Response: `{ token, user: { ... } }`
*   **POST** `/auth/login`
    *   Body: `{ email, password }`
    *   Response: `{ token, user: { ... } }`

### 4.2 Users
*   **GET** `/users/me`
    *   Auth: Required
    *   Response: Current user profile + coin balance.
*   **GET** `/users/suggested`
    *   Params: `limit` (query)
    *   Response: `[ { username, avatar, followersCount, ... } ]`
*   **GET** `/users/:id`
    *   Response: Public profile info.
*   **PUT** `/users/me`
    *   Auth: Required
    *   Body: `{ name, bio, avatar }`

### 4.3 Posts (Feed)
*   **GET** `/posts`
    *   Purpose: Main "For You" feed.
    *   Response: `[ { _id, videoUrl, user: { username, avatar, ... }, likes: [], ... } ]`
*   **GET** `/posts/user/:userId`
    *   Purpose: Profile page videos grid.
*   **POST** `/posts`
    *   Auth: Required
    *   Body: `{ videoUrl, description, song }` (In real app, handles file upload; here assumes URL).

### 4.4 Interactions
*   **POST** `/posts/:id/like`
    *   Auth: Required
    *   Purpose: Toggle like.
*   **GET** `/posts/:id/comments`
    *   Response: List of comments.
*   **POST** `/posts/:id/comments`
    *   Auth: Required
    *   Body: `{ text }`

### 4.5 Messages
*   **GET** `/conversations`
    *   Auth: Required
    *   Response: List of chat threads (for `Messages.jsx` sidebar).
*   **GET** `/conversations/:conversationId/messages`
    *   Auth: Required
    *   Response: Message history for a specific chat.
*   **POST** `/messages`
    *   Auth: Required
    *   Body: `{ recipientId, text }`

### 4.6 Discover
*   **GET** `/discover/trending`
    *   Response: `{ hashtags: [], sounds: [] }`
*   **GET** `/discover/search`
    *   Params: `q` (query)
    *   Response: `{ users: [], videos: [] }`

### 4.7 Live
*   **GET** `/live`
    *   Response: List of active streams.

### 4.8 Wallet (Recharge)
*   **GET** `/wallet/packages`
    *   Response: `[ { coins: 70, price: 0.74 }, ... ]` (Static config served via API).
*   **POST** `/wallet/recharge`
    *   Auth: Required
    *   Body: `{ packageId }`
    *   Response: `{ success: true, newBalance: 100 }`

## 5. Security & Best Practices
*   **Input Validation:** Use `joi` or `express-validator` to validate body params (email format, password length).
*   **Rate Limiting:** Use `express-rate-limit` to prevent abuse.
*   **CORS:** Configure to allow frontend origin.
*   **Error Handling:** Centralized error middleware returning uniform JSON structure `{ error: true, message: "..." }`.
*   **Environment Variables:** Store Port, Mongo URI, and JWT Secret in `.env`.
