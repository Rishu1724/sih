import AsyncStorage from '@react-native-async-storage/async-storage';

// Offline Storage Service for handling data persistence
class OfflineStorageService {
  // Test Data Storage
  static async saveTestData(testData) {
    try {
      const key = `test_${testData.id}`;
      await AsyncStorage.setItem(key, JSON.stringify(testData));
      
      // Also save to test history
      const history = await this.getTestHistory();
      const updatedHistory = [...history, testData];
      await AsyncStorage.setItem('test_history', JSON.stringify(updatedHistory));
      
      return { success: true };
    } catch (error) {
      console.error('Error saving test data:', error);
      return { success: false, error };
    }
  }

  static async getTestData(testId) {
    try {
      const key = `test_${testId}`;
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting test data:', error);
      return null;
    }
  }

  static async getTestHistory() {
    try {
      const data = await AsyncStorage.getItem('test_history');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting test history:', error);
      return [];
    }
  }

  static async updateTestData(testId, updates) {
    try {
      const testData = await this.getTestData(testId);
      if (testData) {
        const updatedData = { ...testData, ...updates };
        await this.saveTestData(updatedData);
        return { success: true };
      }
      return { success: false, error: 'Test not found' };
    } catch (error) {
      console.error('Error updating test data:', error);
      return { success: false, error };
    }
  }

  // User Profile Storage
  static async saveUserProfile(profileData) {
    try {
      await AsyncStorage.setItem('user_profile', JSON.stringify(profileData));
      return { success: true };
    } catch (error) {
      console.error('Error saving user profile:', error);
      return { success: false, error };
    }
  }

  static async getUserProfile() {
    try {
      const data = await AsyncStorage.getItem('user_profile');
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  }

  // Achievements Storage
  static async saveAchievement(achievement) {
    try {
      const achievements = await this.getAchievements();
      const updatedAchievements = [...achievements, achievement];
      await AsyncStorage.setItem('achievements', JSON.stringify(updatedAchievements));
      return { success: true };
    } catch (error) {
      console.error('Error saving achievement:', error);
      return { success: false, error };
    }
  }

  static async getAchievements() {
    try {
      const data = await AsyncStorage.getItem('achievements');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting achievements:', error);
      return [];
    }
  }

  static async checkAndAwardAchievements(testData) {
    try {
      const achievements = await this.getAchievements();
      const testHistory = await this.getTestHistory();
      const newAchievements = [];

      // First Test Achievement
      if (testHistory.length === 1 && !achievements.find(a => a.id === 'first_test')) {
        newAchievements.push({
          id: 'first_test',
          title: 'Getting Started',
          description: 'Completed your first fitness test',
          icon: 'play-arrow',
          color: '#4CAF50',
          earnedDate: new Date().toISOString(),
        });
      }

      // Perfect Score Achievement
      if (testData.overallScore === 100 && !achievements.find(a => a.id === 'perfect_score')) {
        newAchievements.push({
          id: 'perfect_score',
          title: 'Perfect Performance',
          description: 'Achieved a perfect score on a test',
          icon: 'star',
          color: '#FFD700',
          earnedDate: new Date().toISOString(),
        });
      }

      // Streak Achievements
      const streak = await this.calculateStreak();
      if (streak >= 7 && !achievements.find(a => a.id === 'week_streak')) {
        newAchievements.push({
          id: 'week_streak',
          title: 'Week Warrior',
          description: 'Completed tests for 7 consecutive days',
          icon: 'local-fire-department',
          color: '#FF5722',
          earnedDate: new Date().toISOString(),
        });
      }

      // High Score Achievements
      const bestScore = Math.max(...testHistory.map(t => t.overallScore || 0));
      if (bestScore >= 90 && !achievements.find(a => a.id === 'high_performer')) {
        newAchievements.push({
          id: 'high_performer',
          title: 'High Performer',
          description: 'Achieved 90% or higher on a test',
          icon: 'emoji-events',
          color: '#9C27B0',
          earnedDate: new Date().toISOString(),
        });
      }

      // Test Count Achievements
      const testCount = testHistory.length;
      if (testCount >= 10 && !achievements.find(a => a.id === 'test_master')) {
        newAchievements.push({
          id: 'test_master',
          title: 'Test Master',
          description: 'Completed 10 fitness tests',
          icon: 'fitness-center',
          color: '#2196F3',
          earnedDate: new Date().toISOString(),
        });
      }

      // Save new achievements
      for (const achievement of newAchievements) {
        await this.saveAchievement(achievement);
      }

      return newAchievements;
    } catch (error) {
      console.error('Error checking achievements:', error);
      return [];
    }
  }

  // Progress Tracking
  static async calculateStreak() {
    try {
      const testHistory = await this.getTestHistory();
      if (testHistory.length === 0) return 0;

      const sortedTests = testHistory
        .filter(test => test.status === 'completed')
        .sort((a, b) => new Date(b.testDate) - new Date(a.testDate));

      let streak = 0;
      let currentDate = new Date();
      currentDate.setHours(0, 0, 0, 0);

      for (const test of sortedTests) {
        const testDate = new Date(test.testDate);
        testDate.setHours(0, 0, 0, 0);
        
        const dayDiff = Math.floor((currentDate - testDate) / (1000 * 60 * 60 * 24));
        
        if (dayDiff === streak) {
          streak++;
          currentDate.setDate(currentDate.getDate() - 1);
        } else {
          break;
        }
      }

      return streak;
    } catch (error) {
      console.error('Error calculating streak:', error);
      return 0;
    }
  }

  static async getProgressStats() {
    try {
      const testHistory = await this.getTestHistory();
      const completedTests = testHistory.filter(test => test.status === 'completed');
      
      const totalTests = completedTests.length;
      const averageScore = totalTests > 0 
        ? Math.round(completedTests.reduce((sum, test) => sum + (test.overallScore || 0), 0) / totalTests)
        : 0;
      const bestScore = totalTests > 0 
        ? Math.max(...completedTests.map(test => test.overallScore || 0))
        : 0;
      const streak = await this.calculateStreak();

      return {
        totalTests,
        averageScore,
        bestScore,
        streak,
      };
    } catch (error) {
      console.error('Error getting progress stats:', error);
      return {
        totalTests: 0,
        averageScore: 0,
        bestScore: 0,
        streak: 0,
      };
    }
  }

  // Sync with Server
  static async syncWithServer() {
    try {
      const testHistory = await this.getTestHistory();
      const pendingTests = testHistory.filter(test => !test.synced);
      
      // This would typically make API calls to sync data
      // For now, we'll just mark them as synced
      for (const test of pendingTests) {
        await this.updateTestData(test.id, { synced: true });
      }

      return { success: true, syncedCount: pendingTests.length };
    } catch (error) {
      console.error('Error syncing with server:', error);
      return { success: false, error };
    }
  }

  // Clear All Data (for logout)
  static async clearAllData() {
    try {
      await AsyncStorage.multiRemove([
        'test_history',
        'achievements',
        'user_profile',
        'pending_tests',
      ]);
      return { success: true };
    } catch (error) {
      console.error('Error clearing data:', error);
      return { success: false, error };
    }
  }

  // Get Storage Usage
  static async getStorageInfo() {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const testKeys = keys.filter(key => key.startsWith('test_'));
      
      return {
        totalKeys: keys.length,
        testKeys: testKeys.length,
        estimatedSize: 'N/A', // Would need additional calculation
      };
    } catch (error) {
      console.error('Error getting storage info:', error);
      return null;
    }
  }
}

export default OfflineStorageService;
