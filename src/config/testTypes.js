// Test Types Configuration as per SAI requirements
export const TEST_TYPES = {
  HEIGHT_WEIGHT: {
    id: 'height_weight',
    name: 'Height & Weight Assessment',
    icon: 'straighten',
    description: 'Measure your height and weight for BMI calculation',
    duration: '2 minutes',
    difficulty: 'Easy',
    instructions: [
      'Stand straight against a wall',
      'Ensure your heels, back, and head touch the wall',
      'Look straight ahead',
      'Record your height measurement',
      'Step on the scale and record your weight'
    ],
    metrics: ['height', 'weight', 'bmi'],
    videoRequired: true,
    timerRequired: false,
    counterRequired: false,
  },
  VERTICAL_JUMP: {
    id: 'vertical_jump',
    name: 'Vertical Jump Test',
    icon: 'keyboard-arrow-up',
    description: 'Measure your vertical jumping ability',
    duration: '5 minutes',
    difficulty: 'Medium',
    instructions: [
      'Stand next to a wall with your side to it',
      'Reach up and mark the highest point you can touch',
      'Jump as high as possible and mark the highest point',
      'Measure the difference between the two marks',
      'Perform 3 attempts and record the best result'
    ],
    metrics: ['jump_height', 'attempts'],
    videoRequired: true,
    timerRequired: false,
    counterRequired: true,
    maxAttempts: 3,
  },
  SHUTTLE_RUN: {
    id: 'shuttle_run',
    name: 'Shuttle Run Test',
    icon: 'swap-horiz',
    description: 'Test your agility and speed with 20m shuttle runs',
    duration: '10 minutes',
    difficulty: 'Hard',
    instructions: [
      'Set up two lines 20 meters apart',
      'Start at one line',
      'Run to the other line and back',
      'Complete as many shuttles as possible in 1 minute',
      'Count the number of completed shuttles'
    ],
    metrics: ['shuttles_completed', 'time'],
    videoRequired: true,
    timerRequired: true,
    counterRequired: true,
    duration: 60, // seconds
  },
  SIT_UPS: {
    id: 'sit_ups',
    name: 'Sit-ups Test',
    icon: 'fitness-center',
    description: 'Test your core strength with sit-ups',
    duration: '5 minutes',
    difficulty: 'Medium',
    instructions: [
      'Lie on your back with knees bent at 90 degrees',
      'Place hands behind your head',
      'Lift your upper body until your elbows touch your knees',
      'Lower back to starting position',
      'Complete as many sit-ups as possible in 1 minute'
    ],
    metrics: ['sit_ups_count', 'time'],
    videoRequired: true,
    timerRequired: true,
    counterRequired: true,
    duration: 60, // seconds
  },
  ENDURANCE_RUN: {
    id: 'endurance_run',
    name: 'Endurance Run Test',
    icon: 'directions-run',
    description: 'Test your cardiovascular endurance',
    duration: '15 minutes',
    difficulty: 'Hard',
    instructions: [
      'Warm up for 5 minutes',
      'Run at a steady pace for 12 minutes',
      'Cover as much distance as possible',
      'Record the total distance covered',
      'Cool down for 3 minutes'
    ],
    metrics: ['distance_covered', 'time', 'pace'],
    videoRequired: true,
    timerRequired: true,
    counterRequired: false,
    duration: 720, // 12 minutes in seconds
  },
  PUSH_UPS: {
    id: 'push_ups',
    name: 'Push-ups Test',
    icon: 'fitness-center',
    description: 'Test your upper body strength',
    duration: '5 minutes',
    difficulty: 'Medium',
    instructions: [
      'Start in plank position with hands shoulder-width apart',
      'Lower your body until chest nearly touches the ground',
      'Push back up to starting position',
      'Complete as many push-ups as possible in 1 minute',
      'Maintain proper form throughout'
    ],
    metrics: ['push_ups_count', 'time'],
    videoRequired: true,
    timerRequired: true,
    counterRequired: true,
    duration: 60, // seconds
  },
};

export const TEST_CATEGORIES = {
  STRENGTH: {
    name: 'Strength Tests',
    tests: [TEST_TYPES.SIT_UPS, TEST_TYPES.PUSH_UPS],
    color: '#FF5722',
    icon: 'fitness-center',
  },
  CARDIOVASCULAR: {
    name: 'Cardiovascular Tests',
    tests: [TEST_TYPES.ENDURANCE_RUN, TEST_TYPES.SHUTTLE_RUN],
    color: '#E91E63',
    icon: 'favorite',
  },
  POWER: {
    name: 'Power Tests',
    tests: [TEST_TYPES.VERTICAL_JUMP],
    color: '#9C27B0',
    icon: 'flash-on',
  },
  ANTHROPOMETRIC: {
    name: 'Body Measurements',
    tests: [TEST_TYPES.HEIGHT_WEIGHT],
    color: '#3F51B5',
    icon: 'straighten',
  },
};

export const BENCHMARK_LEVELS = {
  EXCELLENT: { min: 90, color: '#4CAF50', label: 'Excellent' },
  GOOD: { min: 75, color: '#8BC34A', label: 'Good' },
  AVERAGE: { min: 60, color: '#FFC107', label: 'Average' },
  BELOW_AVERAGE: { min: 40, color: '#FF9800', label: 'Below Average' },
  POOR: { min: 0, color: '#F44336', label: 'Needs Improvement' },
};

export const AGE_GROUPS = [
  '12-14', '15-17', '18-21', '22-25', '26-30', '31-35', '36-40', '40+'
];

export const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

// Default benchmarks for different age groups and genders
export const DEFAULT_BENCHMARKS = {
  vertical_jump: {
    'Male': {
      '12-14': { excellent: 50, good: 40, average: 30, below_average: 20, poor: 10 },
      '15-17': { excellent: 60, good: 50, average: 40, below_average: 30, poor: 20 },
      '18-21': { excellent: 65, good: 55, average: 45, below_average: 35, poor: 25 },
      '22-25': { excellent: 70, good: 60, average: 50, below_average: 40, poor: 30 },
    },
    'Female': {
      '12-14': { excellent: 40, good: 30, average: 20, below_average: 15, poor: 10 },
      '15-17': { excellent: 45, good: 35, average: 25, below_average: 20, poor: 15 },
      '18-21': { excellent: 50, good: 40, average: 30, below_average: 25, poor: 20 },
      '22-25': { excellent: 55, good: 45, average: 35, below_average: 30, poor: 25 },
    },
  },
  sit_ups: {
    'Male': {
      '12-14': { excellent: 45, good: 35, average: 25, below_average: 15, poor: 10 },
      '15-17': { excellent: 50, good: 40, average: 30, below_average: 20, poor: 15 },
      '18-21': { excellent: 55, good: 45, average: 35, below_average: 25, poor: 20 },
      '22-25': { excellent: 60, good: 50, average: 40, below_average: 30, poor: 25 },
    },
    'Female': {
      '12-14': { excellent: 35, good: 25, average: 15, below_average: 10, poor: 5 },
      '15-17': { excellent: 40, good: 30, average: 20, below_average: 15, poor: 10 },
      '18-21': { excellent: 45, good: 35, average: 25, below_average: 20, poor: 15 },
      '22-25': { excellent: 50, good: 40, average: 30, below_average: 25, poor: 20 },
    },
  },
  shuttle_run: {
    'Male': {
      '12-14': { excellent: 12, good: 10, average: 8, below_average: 6, poor: 4 },
      '15-17': { excellent: 14, good: 12, average: 10, below_average: 8, poor: 6 },
      '18-21': { excellent: 16, good: 14, average: 12, below_average: 10, poor: 8 },
      '22-25': { excellent: 18, good: 16, average: 14, below_average: 12, poor: 10 },
    },
    'Female': {
      '12-14': { excellent: 10, good: 8, average: 6, below_average: 4, poor: 2 },
      '15-17': { excellent: 12, good: 10, average: 8, below_average: 6, poor: 4 },
      '18-21': { excellent: 14, good: 12, average: 10, below_average: 8, poor: 6 },
      '22-25': { excellent: 16, good: 14, average: 12, below_average: 10, poor: 8 },
    },
  },
  endurance_run: {
    'Male': {
      '12-14': { excellent: 2400, good: 2000, average: 1600, below_average: 1200, poor: 800 },
      '15-17': { excellent: 2800, good: 2400, average: 2000, below_average: 1600, poor: 1200 },
      '18-21': { excellent: 3200, good: 2800, average: 2400, below_average: 2000, poor: 1600 },
      '22-25': { excellent: 3600, good: 3200, average: 2800, below_average: 2400, poor: 2000 },
    },
    'Female': {
      '12-14': { excellent: 2000, good: 1600, average: 1200, below_average: 800, poor: 400 },
      '15-17': { excellent: 2400, good: 2000, average: 1600, below_average: 1200, poor: 800 },
      '18-21': { excellent: 2800, good: 2400, average: 2000, below_average: 1600, poor: 1200 },
      '22-25': { excellent: 3200, good: 2800, average: 2400, below_average: 2000, poor: 1600 },
    },
  },
};
