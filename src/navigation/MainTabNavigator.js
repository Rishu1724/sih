import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Import screens
import HomeScreen from '../screens/athlete/HomeScreen';
import TestScreen from '../screens/athlete/TestScreen';
import ResultsScreen from '../screens/athlete/ResultsScreen';
import ProfileScreen from '../screens/athlete/ProfileScreen';
import LeaderboardScreen from '../screens/athlete/LeaderboardScreen';
import TestInstructionsScreen from '../screens/athlete/TestInstructionsScreen';
import VideoRecordingScreen from '../screens/athlete/VideoRecordingScreen';
import TestResultsScreen from '../screens/athlete/TestResultsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const TestStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="TestMain" 
      component={TestScreen} 
      options={{ title: 'Fitness Tests' }}
    />
    <Stack.Screen 
      name="TestInstructions" 
      component={TestInstructionsScreen}
      options={{ title: 'Test Instructions' }}
    />
    <Stack.Screen 
      name="VideoRecording" 
      component={VideoRecordingScreen}
      options={{ title: 'Record Test' }}
    />
    <Stack.Screen 
      name="TestResults" 
      component={TestResultsScreen}
      options={{ title: 'Test Results' }}
    />
  </Stack.Navigator>
);

const ResultsStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="ResultsMain" 
      component={ResultsScreen} 
      options={{ title: 'My Results' }}
    />
    <Stack.Screen 
      name="Leaderboard" 
      component={LeaderboardScreen}
      options={{ title: 'Leaderboard' }}
    />
  </Stack.Navigator>
);

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Tests') {
            iconName = 'fitness-center';
          } else if (route.name === 'Results') {
            iconName = 'assessment';
          } else if (route.name === 'Profile') {
            iconName = 'person';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ title: 'Dashboard' }}
      />
      <Tab.Screen 
        name="Tests" 
        component={TestStack}
        options={{ title: 'Tests' }}
      />
      <Tab.Screen 
        name="Results" 
        component={ResultsStack}
        options={{ title: 'Results' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
