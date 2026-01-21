# Dynamic Analytics Dashboard

## Changes
1.  **Backend**:
    - **Schema Update**: Added `views` field to `Post` model.
    - **Controller**: Created `analyticsController.js` to aggregate user data:
        - Calculates total views, likes, comments, and shares.
        - Mocks "Profile Views" based on follower count (as per demo requirements).
        - Generates pseudo-random daily trend data for the last 7 days to populate charts.
    - **Routes**: Added `/api/v1/analytics` endpoint.

2.  **Frontend**:
    - **API Integration**: `Analytics.jsx` now fetches data from the backend.
    - **Dynamic Metrics**: The "Overview" tab displays real totals from the database.
    - **Interactive Charts**:
        - Implemented a CSS-based bar chart that visualizes the trend data.
        - Clicking on different metrics (Likes, Comments, etc.) updates the chart dynamically.
        - X-Axis displays dynamic dates for the last 7 days.

## How to Test
1.  **Generate Data**: Ensure you have users and posts. Usage of `seedVideos.js` or manual posting will populate totals.
2.  **Navigate**: Go to the **Analytics** page.
3.  **View Overview**:
    - Observe the real numbers for "Video views", "Likes", "Comments", etc.
    - Switch between tabs to see the bar chart update.
    - Start a conversation or like a post, then refresh Analytics to see the numbers increment.
