# Matru-Sneh Health: Android Application

A complete healthcare pregnancy tracking application built with Kotlin, Jetpack Compose, and Firebase.

## Features
- **Splash Screen**: Animated entry.
- **Authentication**: Firebase Email/Google login.
- **Home Dashboard**: Weekly baby growth updates and health tips.
- **Kick Counter**: Track fetal movement with 2-second debounce.
- **Nutrition Tracker**: Daily food checklist for expectant mothers.
- **Reminders**: Vaccination and check-up scheduling (WorkManager).
- **Emergency Alert**: Red flag system for danger signs.
- **AI Chatbot**: Gemini-powered health assistant.
- **Offline Support**: Room Database synchronization.

## How to Run in Android Studio

1. **Clone/Download** the source code.
2. **Open Android Studio** and select "Open" -> select the project root folder.
3. **Connect Firebase**:
   - Go to [Firebase Console](https://console.firebase.google.com/).
   - Create a new project named "Matru-Sneh Health".
   - Add an Android App with package name `com.matrusneh.health`.
   - Download the `google-services.json` file.
   - Place `google-services.json` into the `app/` folder of this project.
4. **Gemini API Key**:
   - Go to [Google AI Studio](https://aistudio.google.com/).
   - Generate an API Key.
   - In `app/src/main/java/com/matrusneh/health/ui/screens/ChatScreen.kt`, replace `"YOUR_GEMINI_API_KEY"` with your key.
5. **Build and Run**:
   - Click the "Run" button (green play icon) in Android Studio.
   - Select an emulator or physical device.

## File Structure
- `app/src/main/java`: Kotlin source code (MVVM architecture).
- `app/src/main/res`: XML resources (themes, strings).
- `build.gradle.kts`: Project and app-level configurations.
- `app/src/main/AndroidManifest.xml`: App permissions and activities.

## Tech Stack
- Frontend: Kotlin, Jetpack Compose, Material 3, Navigation.
- Backend: Firebase Authentication, Firestore, FCM.
- Local DB: Room.
- Background Tasks: WorkManager.
- AI: Gemini API.
