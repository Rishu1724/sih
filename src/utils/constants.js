// App Constants
export const APP_CONFIG = {
  APP_NAME: 'Sports Talent Assessment',
  VERSION: '1.0.0',
  API_BASE_URL: 'https://api.sports-talent-assessment.com',
  SUPPORT_EMAIL: 'support@sports-talent-assessment.com',
  PRIVACY_POLICY_URL: 'https://sports-talent-assessment.com/privacy',
  TERMS_OF_SERVICE_URL: 'https://sports-talent-assessment.com/terms',
};

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    REFRESH_TOKEN: '/auth/refresh',
    LOGOUT: '/auth/logout',
  },
  ATHLETE: {
    PROFILE: '/athlete/profile',
    TEST_HISTORY: '/athlete/tests',
    LEADERBOARD: '/athlete/leaderboard',
    ACHIEVEMENTS: '/athlete/achievements',
  },
  TEST: {
    SUBMIT: '/tests/submit',
    INSTRUCTIONS: '/tests/instructions',
    ANALYZE_VIDEO: '/tests/analyze-video',
    RESULTS: '/tests/results',
    BENCHMARKS: '/tests/benchmarks',
  },
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    ATHLETES: '/admin/athletes',
    TEST_SUBMISSIONS: '/admin/test-submissions',
    ANALYTICS: '/admin/analytics',
    EXPORT: '/admin/export',
  },
  UPLOAD: {
    VIDEO: '/upload/video',
    IMAGE: '/upload/image',
  },
};

// Test Configuration
export const TEST_CONFIG = {
  MAX_VIDEO_SIZE: 100 * 1024 * 1024, // 100MB
  MAX_VIDEO_DURATION: 300, // 5 minutes
  SUPPORTED_VIDEO_FORMATS: ['mp4', 'mov', 'avi'],
  SUPPORTED_IMAGE_FORMATS: ['jpg', 'jpeg', 'png'],
  MIN_VIDEO_DURATION: 5, // 5 seconds
  MAX_RETRY_ATTEMPTS: 3,
};

// UI Constants
export const UI_CONFIG = {
  COLORS: {
    PRIMARY: '#007AFF',
    PRIMARY_DARK: '#0056CC',
    SECONDARY: '#4CAF50',
    ACCENT: '#FF9800',
    ERROR: '#F44336',
    WARNING: '#FFC107',
    SUCCESS: '#4CAF50',
    INFO: '#2196F3',
    BACKGROUND: '#F8F9FA',
    SURFACE: '#FFFFFF',
    TEXT_PRIMARY: '#333333',
    TEXT_SECONDARY: '#666666',
    TEXT_DISABLED: '#999999',
    BORDER: '#E0E0E0',
  },
  FONT_SIZES: {
    TINY: 10,
    SMALL: 12,
    MEDIUM: 14,
    LARGE: 16,
    XLARGE: 18,
    XXLARGE: 20,
    TITLE: 24,
    HEADER: 28,
  },
  SPACING: {
    TINY: 4,
    SMALL: 8,
    MEDIUM: 12,
    LARGE: 16,
    XLARGE: 20,
    XXLARGE: 24,
    SECTION: 32,
  },
  BORDER_RADIUS: {
    SMALL: 4,
    MEDIUM: 8,
    LARGE: 12,
    XLARGE: 16,
    ROUND: 50,
  },
  ELEVATION: {
    NONE: 0,
    SMALL: 1,
    MEDIUM: 2,
    LARGE: 4,
    XLARGE: 8,
  },
};

// Animation Constants
export const ANIMATION_CONFIG = {
  DURATION: {
    FAST: 200,
    NORMAL: 300,
    SLOW: 500,
    VERY_SLOW: 1000,
  },
  EASING: {
    EASE_IN: 'ease-in',
    EASE_OUT: 'ease-out',
    EASE_IN_OUT: 'ease-in-out',
    LINEAR: 'linear',
  },
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  TEST_HISTORY: 'test_history',
  ACHIEVEMENTS: 'achievements',
  USER_PROFILE: 'user_profile',
  PENDING_TESTS: 'pending_tests',
  SETTINGS: 'settings',
  CACHE: 'cache',
};

// Validation Rules
export const VALIDATION_RULES = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[6-9]\d{9}$/,
  PASSWORD: {
    MIN_LENGTH: 8,
    REQUIRE_UPPERCASE: true,
    REQUIRE_LOWERCASE: true,
    REQUIRE_NUMBER: true,
    REQUIRE_SPECIAL: false,
  },
  NAME: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 50,
  },
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Session expired. Please login again.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'Requested resource not found.',
  VALIDATION: 'Please check your input and try again.',
  SERVER: 'Server error. Please try again later.',
  TIMEOUT: 'Request timeout. Please try again.',
  GENERIC: 'Something went wrong. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Login successful!',
  REGISTER: 'Registration successful!',
  PROFILE_UPDATE: 'Profile updated successfully!',
  TEST_SUBMIT: 'Test submitted successfully!',
  PASSWORD_RESET: 'Password reset email sent!',
  LOGOUT: 'Logged out successfully!',
};

// Test Status
export const TEST_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  FAILED: 'failed',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

// Achievement Types
export const ACHIEVEMENT_TYPES = {
  FIRST_TEST: 'first_test',
  PERFECT_SCORE: 'perfect_score',
  STREAK: 'streak',
  HIGH_PERFORMER: 'high_performer',
  TEST_MASTER: 'test_master',
  CONSISTENT: 'consistent',
  IMPROVEMENT: 'improvement',
};

// Notification Types
export const NOTIFICATION_TYPES = {
  ACHIEVEMENT: 'achievement',
  TEST_RESULT: 'test_result',
  REMINDER: 'reminder',
  SYSTEM: 'system',
  PROMOTIONAL: 'promotional',
};

// Camera Settings
export const CAMERA_CONFIG = {
  QUALITY: {
    LOW: 0.3,
    MEDIUM: 0.5,
    HIGH: 0.7,
    VERY_HIGH: 0.9,
  },
  RESOLUTION: {
    LOW: { width: 480, height: 360 },
    MEDIUM: { width: 720, height: 480 },
    HIGH: { width: 1280, height: 720 },
    VERY_HIGH: { width: 1920, height: 1080 },
  },
  FLASH_MODES: {
    OFF: 'off',
    ON: 'on',
    AUTO: 'auto',
    TORCH: 'torch',
  },
};

// Performance Thresholds
export const PERFORMANCE_THRESHOLDS = {
  EXCELLENT: 90,
  GOOD: 75,
  AVERAGE: 60,
  BELOW_AVERAGE: 40,
  POOR: 0,
};

// Cache Configuration
export const CACHE_CONFIG = {
  TTL: {
    SHORT: 5 * 60 * 1000, // 5 minutes
    MEDIUM: 30 * 60 * 1000, // 30 minutes
    LONG: 60 * 60 * 1000, // 1 hour
    VERY_LONG: 24 * 60 * 60 * 1000, // 24 hours
  },
  MAX_SIZE: 50 * 1024 * 1024, // 50MB
};

// Feature Flags
export const FEATURE_FLAGS = {
  OFFLINE_MODE: true,
  PUSH_NOTIFICATIONS: true,
  SOCIAL_SHARING: true,
  ADVANCED_ANALYTICS: true,
  AI_ANALYSIS: true,
  GAMIFICATION: true,
  DARK_MODE: false,
  MULTI_LANGUAGE: false,
};

// Device Requirements
export const DEVICE_REQUIREMENTS = {
  MIN_ANDROID_VERSION: 21, // Android 5.0
  MIN_IOS_VERSION: 11.0,
  MIN_RAM: 2, // GB
  MIN_STORAGE: 1, // GB
  REQUIRED_PERMISSIONS: [
    'CAMERA',
    'RECORD_AUDIO',
    'WRITE_EXTERNAL_STORAGE',
    'READ_EXTERNAL_STORAGE',
  ],
};

// Analytics Events
export const ANALYTICS_EVENTS = {
  APP_OPENED: 'app_opened',
  USER_REGISTERED: 'user_registered',
  USER_LOGGED_IN: 'user_logged_in',
  TEST_STARTED: 'test_started',
  TEST_COMPLETED: 'test_completed',
  TEST_SUBMITTED: 'test_submitted',
  ACHIEVEMENT_EARNED: 'achievement_earned',
  VIDEO_RECORDED: 'video_recorded',
  ERROR_OCCURRED: 'error_occurred',
};

export default {
  APP_CONFIG,
  API_ENDPOINTS,
  TEST_CONFIG,
  UI_CONFIG,
  ANIMATION_CONFIG,
  STORAGE_KEYS,
  VALIDATION_RULES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  TEST_STATUS,
  ACHIEVEMENT_TYPES,
  NOTIFICATION_TYPES,
  CAMERA_CONFIG,
  PERFORMANCE_THRESHOLDS,
  CACHE_CONFIG,
  FEATURE_FLAGS,
  DEVICE_REQUIREMENTS,
  ANALYTICS_EVENTS,
};
