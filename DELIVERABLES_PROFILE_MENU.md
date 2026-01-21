# Profile Menu (Logout) Feature

## Changes
1.  **Frontend (`TopNavbar.jsx`)**:
    - Replaced the direct profile image navigation with a hoverable "Profile Menu".
    - Added state `showProfileMenu` to toggle visibility.
    - Implemented dropdown UI including:
        - **View Profile**: Navigates to `/profile`.
        - **Settings**: Navigates to `/settings`.
        - **Log Out**:
            - Clears `localStorage` (token and user data).
            - Redirects to `/login` via `window.location.href` to ensure full state reset.

## How to Test
1.  **Login**: Ensure you are logged in.
2.  **Top Right Corner**: Hover over your profile avatar in the header.
3.  **Dropdown**: A menu should appear.
4.  **Log Out**: Click "Log out".
5.  **Verify**: You should be redirected to the Login page, and your session should be cleared.
