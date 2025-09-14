import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomCard from '../../components/CustomCard';
import { Colors } from '../../constants/colors';
import { TEST_CONFIG } from '../../constants/tests';
import { useTest } from '../../contexts/TestContext';

const { width } = Dimensions.get('window');

const HistoryScreen = () => {
  const { testHistory } = useTest();

  const renderTestHistoryItem = ({ item }) => {
    const config = TEST_CONFIG[item.testType];
    
    return (
      <CustomCard style={styles.historyCard}>
        <View style={styles.historyHeader}>
          <View style={styles.testInfo}>
            <MaterialCommunityIcons
              name={config.icon}
              size={24}
              color={Colors.primary}
            />
            <View style={styles.testDetails}>
              <Text style={styles.testName}>{config.name}</Text>
              <Text style={styles.testDate}>
                {new Date(item.timestamp).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
          </View>
          <View style={styles.scoreContainer}>
            {item.score && (
              <Text style={styles.score}>{item.score}</Text>
            )}
            <Text style={styles.status}>
              {item.completed ? 'Completed' : 'In Progress'}
            </Text>
          </View>
        </View>
        
        {item.results && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Results:</Text>
            <View style={styles.resultsList}>
              {Object.entries(item.results).map(([key, value]) => (
                <View key={key} style={styles.resultItem}>
                  <Text style={styles.resultKey}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}:
                  </Text>
                  <Text style={styles.resultValue}>{value}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
        
        {item.notes && (
          <View style={styles.notesContainer}>
            <Text style={styles.notesTitle}>Notes:</Text>
            <Text style={styles.notesText}>{item.notes}</Text>
          </View>
        )}
      </CustomCard>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <MaterialCommunityIcons
        name="history"
        size={80}
        color={Colors.gray}
      />
      <Text style={styles.emptyTitle}>No Test History Yet</Text>
      <Text style={styles.emptyMessage}>
        Complete your first assessment test to see your history here
      </Text>
    </View>
  );

  const renderStatsHeader = () => {
    if (testHistory.length === 0) return null;

    const completedTests = testHistory.filter(test => test.completed).length;
    const averageScore = testHistory
      .filter(test => test.score)
      .reduce((sum, test, _, arr) => sum + test.score / arr.length, 0);

    return (
      <View style={styles.statsSection}>
        <Text style={styles.statsTitle}>Statistics</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{testHistory.length}</Text>
            <Text style={styles.statLabel}>Total Tests</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{completedTests}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          {averageScore > 0 && (
            <>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{Math.round(averageScore)}</Text>
                <Text style={styles.statLabel}>Avg Score</Text>
              </View>
            </>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={testHistory}
        renderItem={renderTestHistoryItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderStatsHeader}
        ListEmptyComponent={renderEmptyState}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  statsSection: {
    marginBottom: 20,
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 20,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.lightGray,
    marginHorizontal: 15,
  },
  historyCard: {
    marginBottom: 15,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  testInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  testDetails: {
    marginLeft: 12,
    flex: 1,
  },
  testName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  testDate: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  scoreContainer: {
    alignItems: 'flex-end',
  },
  score: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 2,
  },
  status: {
    fontSize: 12,
    color: Colors.success,
    fontWeight: '500',
  },
  resultsContainer: {
    marginBottom: 15,
  },
  resultsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  resultsList: {
    backgroundColor: Colors.background,
    borderRadius: 8,
    padding: 12,
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  resultKey: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  resultValue: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
  },
  notesContainer: {
    marginTop: 10,
  },
  notesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 6,
  },
  notesText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 20,
    marginBottom: 10,
  },
  emptyMessage: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 24,
  },
});

export default HistoryScreen;