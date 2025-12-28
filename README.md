# Offline-First News Reader

## Project Overview

Offline-First News Reader is a mobile application developed using React Native that allows users to read news articles even when an internet connection is unavailable. The application follows an offline-first architecture by caching news data locally and synchronizing it automatically when the device comes back online.

The application fetches news from a public News API, stores articles locally using Realm, and provides features such as searching, bookmarking, and network status awareness. This ensures a seamless and reliable user experience across different network conditions.

---

## Objectives

- To design and develop an offline-first mobile application
- To implement local data persistence using Realm
- To handle network connectivity changes gracefully
- To synchronize remote and local data automatically
- To provide a clean and user-friendly interface for reading news

---

## Features

- Fetches latest news articles from a public News API
- Offline-first support using local data caching
- Automatic synchronization when network connectivity is restored
- Bookmarking of news articles
- Search functionality for filtering articles by title
- Online and offline network status indicator
- Android APK generation for deployment

---

## Technologies Used

- React Native
- JavaScript and TypeScript
- Redux Toolkit for state management
- Realm Database for local persistent storage
- Axios for API communication
- @react-native-community/netinfo for network detection
- Android Studio and Android Emulator

---

## Application Architecture

The application follows a modular and scalable architecture:

src/
├── api/ # API request handling
├── features/news/ # Redux slice, services, and business logic
├── realm/ # Realm schema and configuration
├── screens/ # UI screens
├── store/ # Redux store setup
└── utils/ # Network utilities


---

## Offline-First Strategy

1. When the application is online, news articles are fetched from the News API using Axios.
2. Fetched articles are stored locally in Realm for persistence.
3. When the device goes offline, the application loads articles directly from Realm instead of making API calls.
4. Network connectivity is continuously monitored using NetInfo.
5. Once the device reconnects to the internet, the application automatically synchronizes and updates the cached data.

This approach ensures that users can access previously loaded news content even without an internet connection.

---

## Local Data Storage

Realm is used as the local database to store news articles. Each article is stored with a unique identifier and additional attributes such as bookmark status and read status. Realm provides fast local access and efficient updates, making it suitable for offline-first mobile applications.

---

## State Management

Redux Toolkit is used for managing application state, including:
- List of news articles
- Bookmarked articles
- Read articles
- Loading and network states

Redux ensures predictable state updates and easy scalability of the application.

---

## Network Connectivity Handling

The application uses NetInfo to detect network connectivity changes. Both connection availability and actual internet reachability are checked to avoid false positives, especially in emulator environments.

The user interface clearly indicates whether the application is online or offline.

---

## Offline Testing

Offline behavior was tested using the Android Emulator and ADB commands:

```bash
adb shell svc wifi disable
adb shell svc data disable

he application continued to display cached news articles and bookmarks while offline, confirming correct offline-first behavior.

How to Run the Application
Prerequisites

Node.js

Android Studio

Android SDK

React Native CLI

Steps
npm install
npx react-native start
npx react-native run-android

APK Generation

To generate a release APK:

cd android
gradlew assembleRelease


The generated APK will be available at:

android/app/build/outputs/apk/release/

Limitations

The application requires an initial internet connection to fetch and cache news articles.

Pagination and category-based filtering are not implemented.

UI customization options such as themes are minimal.

Future Enhancements

Category-based news filtering

Separate bookmarks screen

Pagination and infinite scrolling

Dark mode support

Improved UI animations

Push notifications for breaking news

Conclusion

Offline-First News Reader demonstrates a robust implementation of offline-first architecture in a React Native application. By combining Redux Toolkit, Realm, and network awareness, the application delivers reliable performance and accessibility across varying network conditions.

Author Divya Naga Satya Poduri

