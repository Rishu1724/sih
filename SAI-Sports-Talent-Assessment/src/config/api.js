// API Configuration for React Native App
import { Platform } from 'react-native';

// Get backend URL based on platform
const getBackendUrl = () => {
  if (Platform.OS === 'web') {
    return 'http://localhost:5000';
  } else {
    // For mobile, use the computer's IP address
    // Replace this with your computer's actual IP address when testing on real device
    return 'http://10.0.2.2:5000'; // Android emulator
    // return 'http://192.168.1.100:5000'; // Replace with your actual IP for real device
  }
};

export const API_CONFIG = {
  BASE_URL: getBackendUrl(),
  ENDPOINTS: {
    // Authentication
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
    
    // Athletes
    ATHLETES: '/api/athletes',
    ATHLETE_REGISTER: '/api/athletes/register',
    
    // Assessments
    ASSESSMENTS: '/api/assessments',
    ASSESSMENT_SUBMIT: '/api/assessments/submit',
    
    // OTP
    OTP_SEND: '/api/otp/send-otp',
    OTP_VERIFY: '/api/otp/verify-otp',
    OTP_RESEND: '/api/otp/resend-otp',
    
    // Uploads
    UPLOADS: '/api/uploads',
  },
  
  // Request timeout
  TIMEOUT: 30000,
  
  // Default headers
  HEADERS: {
    'Content-Type': 'application/json',
  },
};

export default API_CONFIG;