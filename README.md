# Welcome to your Expo app 👋

This is an [Expo] (https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Set up your API token
   - Create a `.env` file in the root directory of your project.
   - Add the following line `EXPO_PUBLIC_FAVQS_API_TOKEN=your_api_token_here` to the `.env` file, replacing `your_api_token_here` with your actual API token:

2. Install dependencies

   ```bash
   npm install
   ```

3. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

# Testing Documentation

This document provides information about the testing setup and practices for the Vodafone Ziggo Case project.

## Test Setup

### Test Framework
- **Jest**: Testing framework (v29.7.0)
- **jest-expo**: Expo-specific Jest preset (v57.0.0)
- **@testing-library/react-native**: React Native testing utilities (v14.0.1)
- **@testing-library/jest-native**: Additional Jest matchers for React Native (v5.4.3)

## Running Tests

```bash
# Run all tests
npm test
```

## Application Structure

```
vodafone-ziggo-case/
├── src/
│   ├── app/                          # Expo Router pages
│   │   ├── _layout.tsx              # Root layout
│   │   ├── index.tsx                # Home/Quote of the day screen
│   │   ├── favorites.tsx            # Favorites list screen
│   │   └── search/                  # Search feature
│   │       ├── _layout.tsx          # Search layout
│   │       ├── index.tsx            # Search screen
│   │       └── detail.tsx           # Quote detail screen
│   │
│   ├── components/                   # Reusable UI components
│   │   ├── animated-icon.tsx        # Animated icon component
│   │   ├── quote-display.tsx        # Quote display component
│   │   ├── tab-items.tsx            # Tab navigation items
│   │   ├── themed-text.tsx          # Themed text component
│   │   └── themed-view.tsx          # Themed view component
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── use-color-scheme.ts      # Color scheme detection
│   │   ├── use-favorites-list.ts    # Favorites list management
│   │   ├── use-favorites.ts         # Favorite operations
│   │   ├── use-quote-of-the-day.ts  # Quote of the day fetching
│   │   ├── use-quotes.ts            # Quotes search and fetching
│   │   └── use-theme.ts             # Theme management
│   │
│   ├── services/                     # Business logic & API services
│   │   ├── __tests__/               # Service tests
│   │   │   ├── favorites.test.ts    # Favorites service tests
│   │   │   └── quotes.test.ts       # Quotes API tests
│   │   ├── favorites.ts             # Favorites storage service
│   │   └── quotes.ts                # Quotes API service
│   │
│   ├── constants/                    # App constants
│   │   └── theme.ts                 # Theme colors and styling
│   │
│   └── global.css                    # Global styles
│
├── assets/                           # Static assets (images, fonts)
├── .env                              # Environment variables (gitignored)
├── .env.example                      # Environment variables template
├── jest.config.js                    # Jest configuration
├── jest.setup.js                     # Jest setup and global mocks
├── tsconfig.json                     # TypeScript configuration
├── app.json                          # Expo configuration
└── package.json                      # Dependencies and scripts
```

### Architecture Overview

- **Routing** (`src/app/`): File-based routing with Expo Router
- **Components** (`src/components/`): Reusable UI components that handle presentation and user interface
- **Hooks** (`src/hooks/`): Custom React hooks that encapsulate stateful logic, data fetching, and side effects. They connect components to services and manage component state
- **Services** (`src/services/`): Business logic layer that handles API calls (quotes.ts) and local storage operations (favorites.ts). Pure functions that are independent of React
- **Constants** (`src/constants/`): Application-wide constants like theme colors and configuration values
