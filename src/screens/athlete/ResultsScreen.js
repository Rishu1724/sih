import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { athleteAPI } from '../../services/api';

const { width } = Dimensions.get('window');

const ResultsScreen = ({ navigation }) => {
  const [testHistory, setTestHistory] = useState([]);
  const [overallStats, setOverallStats] = useState({
    totalTests: 0,
    averageScore: 0,
    bestScore: 0,
    improvement: 0,
  });
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  useEffect(() => {
    loadTestHistory();
  }, []);

  const loadTestHistory = async () => {
    try {
      const response = await athleteAPI.getTestHistory();
      const tests = response.data;
      setTestHistory(tests);
      
      // Calculate overall stats
      const completedTests = tests.filter(test => test.status === 'completed');
      const totalTests = completedTests.length;
      const averageScore = totalTests > 0 
        ? Math.round(completedTests.reduce((sum, test) => sum + test.overallScore, 0) / totalTests)
        : 0;
      const bestScore = totalTests > 0 
        ? Math.max(...completedTests.map(test => test.overallScore))
        : 0;
      
      setOverallStats({
        totalTests,
        averageScore,
        bestScore,
        improvement: 0, // This would be calculated based on historical data
      });
    } catch (error) {
      console.error('Error loading test history:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTestHistory();
    setRefreshing(false);
  };

  const getFilteredTests = () => {
    const now = new Date();
    const filterDate = new Date();
    
    switch (selectedPeriod) {
      case 'week':
        filterDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        filterDate.setMonth(now.getMonth() - 1);
        break;
      case 'year':
        filterDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        return testHistory;
    }
    
    return testHistory.filter(test => new Date(test.testDate) >= filterDate);
  };

  const getScoreColor = (score) => {
    if (score >= 90) return '#4CAF50';
    if (score >= 75) return '#8BC34A';
    if (score >= 60) return '#FFC107';
    if (score >= 40) return '#FF9800';
    return '#F44336';
  };

  const TestCard = ({ test, onPress }) => (
    <TouchableOpacity style={styles.testCard} onPress={onPress}>
      <View style={styles.testCardHeader}>
        <View style={styles.testInfo}>
          <Text style={styles.testName}>{test.testType}</Text>
          <Text style={styles.testDate}>
            {new Date(test.testDate).toLocaleDateString()}
          </Text>
        </View>
        <View style={[styles.scoreBadge, { backgroundColor: getScoreColor(test.overallScore) }]}>
          <Text style={styles.scoreText}>{test.overallScore}%</Text>
        </View>
      </View>
      
      <View style={styles.testMetrics}>
        {test.metrics?.slice(0, 3).map((metric, index) => (
          <View key={index} style={styles.metricItem}>
            <Text style={styles.metricLabel}>{metric.name}</Text>
            <Text style={styles.metricValue}>
              {metric.value} {metric.unit}
            </Text>
          </View>
        ))}
      </View>
      
      <View style={styles.testFooter}>
        <View style={styles.statusContainer}>
          <Icon 
            name="verified" 
            size={16} 
            color={test.status === 'completed' ? '#4CAF50' : '#FF9800'} 
          />
          <Text style={[styles.statusText, { 
            color: test.status === 'completed' ? '#4CAF50' : '#FF9800' 
          }]}>
            {test.status}
          </Text>
        </View>
        <Icon name="chevron-right" size={20} color="#CCCCCC" />
      </View>
    </TouchableOpacity>
  );

  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: color }]}>
        <Icon name={icon} size={24} color="#FFFFFF" />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
      {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
    </View>
  );

  const PeriodFilter = () => (
    <View style={styles.periodFilter}>
      {[
        { id: 'all', label: 'All Time' },
        { id: 'week', label: 'This Week' },
        { id: 'month', label: 'This Month' },
        { id: 'year', label: 'This Year' },
      ].map((period) => (
        <TouchableOpacity
          key={period.id}
          style={[
            styles.periodButton,
            selectedPeriod === period.id && styles.periodButtonSelected
          ]}
          onPress={() => setSelectedPeriod(period.id)}
        >
          <Text style={[
            styles.periodButtonText,
            selectedPeriod === period.id && styles.periodButtonTextSelected
          ]}>
            {period.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const PerformanceChart = () => {
    const filteredTests = getFilteredTests();
    const chartData = {
      labels: filteredTests.slice(-7).map(test => 
        new Date(test.testDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      ),
      datasets: [
        {
          data: filteredTests.slice(-7).map(test => test.overallScore),
          color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
        },
      ],
    };

    if (filteredTests.length < 2) {
      return (
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Performance Trend</Text>
          <View style={styles.noDataContainer}>
            <Icon name="show-chart" size={48} color="#CCCCCC" />
            <Text style={styles.noDataText}>Not enough data to show trends</Text>
            <Text style={styles.noDataSubtext}>Complete more tests to see your progress</Text>
          </View>
        </View>
      );
    }

    return (
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Performance Trend</Text>
        <LineChart
          data={chartData}
          width={width - 40}
          height={200}
          chartConfig={{
            backgroundColor: '#FFFFFF',
            backgroundGradientFrom: '#FFFFFF',
            backgroundGradientTo: '#FFFFFF',
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            style: {
              borderRadius: 16,
            },
            propsForDots: {
              r: '6',
              strokeWidth: '2',
              stroke: '#007AFF',
            },
          }}
          style={styles.chart}
        />
      </View>
    );
  };

  const filteredTests = getFilteredTests();

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <LinearGradient
        colors={['#007AFF', '#0056CC']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>My Results</Text>
        <Text style={styles.headerSubtitle}>Track your fitness journey</Text>
      </LinearGradient>

      <View style={styles.content}>
        {/* Overall Stats */}
        <View style={styles.statsContainer}>
          <StatCard
            title="Tests Completed"
            value={overallStats.totalTests}
            icon="fitness-center"
            color="#4CAF50"
          />
          <StatCard
            title="Average Score"
            value={`${overallStats.averageScore}%`}
            icon="star"
            color="#FF9800"
          />
          <StatCard
            title="Best Score"
            value={`${overallStats.bestScore}%`}
            icon="emoji-events"
            color="#9C27B0"
          />
        </View>

        {/* Performance Chart */}
        <PerformanceChart />

        {/* Period Filter */}
        <PeriodFilter />

        {/* Test History */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Test History</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Leaderboard')}>
              <Text style={styles.seeAllText}>Leaderboard</Text>
            </TouchableOpacity>
          </View>
          
          {filteredTests.length > 0 ? (
            filteredTests.map((test, index) => (
              <TestCard
                key={index}
                test={test}
                onPress={() => navigation.navigate('TestResults', { 
                  testId: test.id, 
                  testType: { name: test.testType } 
                })}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Icon name="fitness-center" size={48} color="#CCCCCC" />
              <Text style={styles.emptyStateText}>No tests completed yet</Text>
              <Text style={styles.emptyStateSubtext}>Start your first fitness test!</Text>
              <TouchableOpacity
                style={styles.startTestButton}
                onPress={() => navigation.navigate('Tests')}
              >
                <Text style={styles.startTestButtonText}>Start Test</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E0E0E0',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  statTitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  statSubtitle: {
    fontSize: 10,
    color: '#999',
    textAlign: 'center',
    marginTop: 2,
  },
  chartContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  noDataContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noDataText: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
    fontWeight: '500',
  },
  noDataSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
    textAlign: 'center',
  },
  periodFilter: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
    marginBottom: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  periodButtonSelected: {
    backgroundColor: '#007AFF',
  },
  periodButtonText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  periodButtonTextSelected: {
    color: '#FFFFFF',
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  seeAllText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  testCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  testCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  testInfo: {
    flex: 1,
  },
  testName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  testDate: {
    fontSize: 14,
    color: '#666',
  },
  scoreBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  scoreText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  testMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  metricItem: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  testFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 5,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
    fontWeight: '500',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
    marginBottom: 20,
  },
  startTestButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  startTestButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ResultsScreen;
