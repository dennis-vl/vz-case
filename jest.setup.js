// Setup file for Jest
import '@testing-library/jest-native/extend-expect';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Global fetch mock setup
global.fetch = jest.fn();

// Setup environment variables for tests
process.env.EXPO_PUBLIC_FAVQS_API_TOKEN = 'your_api_token_here';
