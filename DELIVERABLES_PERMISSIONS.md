# Comments & Permissions Integration

## Changes
1. **Frontend (`Create.jsx`)**:
   - Added state for Post Permissions (`allowComments`, `allowDuet`, `allowStitch`).
   - Made the UI dynamic: Clicking these options now toggles the state visually (red checkmark).
   - Included `permissions` and `privacy` in the Post API payload.

2. **Backend (`models/Post.js`)**:
   - Added `privacy` field (Enums: Everyone, Friends, Private).
   - Added `permissions` object schema (stores the boolean flags).

3. **Backend (`controllers/postController.js`)**:
   - Updated `createPost` to extract and save `privacy` and `permissions` from request body.

4. **Frontend (`RightPanel.jsx`)**:
   - Added logic to check `video.permissions.allowComments`.
   - if `false`, the comment input is hidden and replaced with "Comments are turned off".

## How to Test
1. Go to **Upload** (Classic 'post' or Desktop upload).
2. Uncheck "Comment" in the "Allow users to" section.
3. Post the video.
4. Find the video in the feed (Refresh if needed).
5. Click the `Comment` bubble icon to open the panel.
6. **Expectation**: The comment input area is replaced by "Comments are turned off." message.
