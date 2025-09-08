# Firebase Setup Instructions

Follow these steps to set up Firebase for your Interactive Course Assignment Solver:

## 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter your project name (e.g., "course-assignment-solver")
4. Choose whether to enable Google Analytics (optional)
5. Click "Create project"

## 2. Set up Firestore Database

1. In your Firebase project console, click on "Firestore Database" in the left sidebar
2. Click "Create database"
3. Choose "Start in test mode" (for development) or "Start in production mode" (for production)
4. Select a location for your database (choose the closest to your users)
5. Click "Done"

## 3. Get Firebase Configuration

1. In your Firebase project console, click on the gear icon (⚙️) next to "Project Overview"
2. Select "Project settings"
3. Scroll down to "Your apps" section
4. Click on the web icon (`</>`) to add a web app
5. Enter an app nickname (e.g., "course-solver-web")
6. Click "Register app"
7. Copy the Firebase configuration object

## 4. Configure Environment Variables

1. Create a `.env` file in your project root (copy from `.env.example`)
2. Fill in your Firebase configuration values:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## 5. Set up Firestore Security Rules (Optional but Recommended)

1. In Firestore Database, go to the "Rules" tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all courses
    match /courses/{courseId} {
      allow read: if true;
      // Only allow write access for authenticated admin users
      // You can customize this based on your authentication setup
      allow write: if true; // Change this for production
    }
  }
}
```

## 6. Initialize Sample Data (Optional)

The app will work with an empty database, but you can add some sample data:

1. Go to Firestore Database in your Firebase console
2. Click "Start collection"
3. Collection ID: `courses`
4. Add a document with auto-generated ID and these fields:

```json
{
  "title": "Engineering Mathematics I",
  "description": "Fundamental mathematical concepts for engineering applications",
  "assignments": [
    {
      "id": "1",
      "title": "Week 1 Assignment",
      "description": "Basic calculus and area calculations",
      "questions": [
        {
          "id": "1",
          "title": "Question 1: Rectangle Area",
          "text": "Calculate the area of a rectangle with length {var1} and width {var2}.",
          "variables": ["length", "width"],
          "pythonCode": "result = var1 * var2\nprint(f\"The area is {result} square units\")"
        }
      ]
    }
  ],
  "createdAt": "2025-01-27T12:00:00Z",
  "updatedAt": "2025-01-27T12:00:00Z"
}
```

## 7. Test the Connection

1. Start your development server: `npm run dev`
2. The app should now connect to Firebase
3. Any data you add through the admin panel will be saved to Firestore
4. Changes will sync in real-time across all connected clients

## 8. Production Deployment

For production deployment:

1. Update Firestore security rules to be more restrictive
2. Set up proper authentication if needed
3. Use production environment variables
4. Consider setting up Firebase hosting for easy deployment

## Troubleshooting

- **Connection Issues**: Check that all environment variables are correctly set
- **Permission Denied**: Verify your Firestore security rules
- **Data Not Syncing**: Check the browser console for any Firebase errors
- **Build Errors**: Ensure all Firebase packages are properly installed

## Features Enabled

With Firebase integration, your app now has:

✅ **Real-time Data Sync**: Changes appear instantly across all connected clients
✅ **Persistent Storage**: All courses, assignments, and questions are saved permanently
✅ **Offline Support**: Firebase provides automatic offline caching
✅ **Scalable Backend**: Firebase handles scaling automatically
✅ **Admin Panel**: Full CRUD operations with real-time updates
✅ **Loading States**: Proper loading and error handling
✅ **Data Validation**: Built-in data validation and error handling

Your Interactive Course Assignment Solver is now ready for production use!