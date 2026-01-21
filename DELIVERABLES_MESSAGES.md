# Message Page Real-Time Update

## Changes
- **Backend (`backend/socket/index.js`)**: Added `dm:message` event handler.
  - Supports creating new conversations from scratch via socket.
  - Supports continuing existing conversations.
  - Emits `dm:sent` to sender (confirmation).
  - Emits `message:new` to recipient.

- **Frontend (`frontend/src/pages/Messages.jsx`)**:
  - Switched `handleSendMessage` from REST API (`POST /messages`) to Socket (`socket.emit('dm:message')`).
  - Added optimistic UI updates for instant feel.
  - Added `dm:sent` listener to finalize message IDs and update conversation IDs for new chats.
  - Ensures no page refresh is needed for sending/receiving DMs.

## How to Test
1. Open "Messages" page.
2. Search for a user and select them (starts a `temp` conversation).
3. Type and send a message.
   - It should appear instantly (Optimistic).
   - It should be sent to server via Socket.
   - The conversation should be created in backend.
   - Sender should receive `dm:sent`.
   - Receiver should receive `message:new`.
