import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { testAPI } from '../../services/api';
import { BENCHMARK_LEVELS } from '../../config/testTypes';

const { width } = Dimensions.get('window');

const TestResultsScreen = ({ route, navigation }) => {
  const { testId, testType } = route.params;
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTestResults();
  }, []);

  const loadTestResults = async () => {
    try {
      setIsLoading(true);
      const response = await testAPI.getTestResults(testId);
      setResults(response.data);
    } catch (error) {
      setError('Failed to load test results');
      console.error('Error loading results:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getBenchmarkLevel = (score) => {
    if (score >= 90) return BENCHMARK_LEVELS.EXCELLENT;
    if (score >= 75) return BENCHMARK_LEVELS.GOOD;
    if (score >= 60) return BENCHMARK_LEVELS.AVERAGE;
    if (score >= 40) return BENCHMARK_LEVELS.BELOW_AVERAGE;
    return BENCHMARK_LEVELS.POOR;
  };

  const MetricCard = ({ title, value, unit, score, benchmark }) => {
    const level = getBenchmarkLevel(score);
    
    return (
      <View style={styles.metricCard}>
        <View style={styles.metricHeader}>
          <Text style={styles.metricTitle}>{title}</Text>
          <View style={[styles.scoreBadge, { backgroundColor: level.color }]}>
            <Text style={styles.scoreText}>{score}%</Text>
          </View>
        </View>
        <View style={styles.metricValue}>
          <Text style={styles.valueText}>{value}</Text>
          <Text style={styles.unitText}>{unit}</Text>
        </View>
        <Text style={[styles.benchmarkText, { color: level.color }]}>
          {level.label}
        </Text>
      </View>
    );
  };

  const ProgressChart = ({ data }) => {
    const chartData = {
      labels: ['Previous', 'Current'],
      datasets: [
        {
          data: [data.previous || 0, data.current || 0],
          color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
        },
      ],
    };

    return (
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Performance Comparison</Text>
        <BarChart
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
          }}
          style={styles.chart}
        />
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Analyzing your test results...</Text>
      </View>
    );
  }

  if (error || !results) {
    return (
      <View style={styles.errorContainer}>
        <Icon name="error" size={48} color="#F44336" />
        <Text style={styles.errorText}>{error || 'No results available'}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={loadTestResults}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#007AFF', '#0056CC']}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Test Results</Text>
          <Text style={styles.headerSubtitle}>{testType?.name || 'Fitness Test'}</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Overall Score */}
        <View style={styles.overallScoreCard}>
          <Text style={styles.overallScoreTitle}>Overall Performance</Text>
          <View style={styles.overallScoreValue}>
            <Text style={styles.scoreNumber}>{results.overallScore}%</Text>
            <Text style={styles.scoreLabel}>
              {getBenchmarkLevel(results.overallScore).label}
            </Text>
          </View>
          <View style={styles.scoreBar}>
            <View 
              style={[
                styles.scoreFill, 
                { 
                  width: `${results.overallScore}%`,
                  backgroundColor: getBenchmarkLevel(results.overallScore).color
                }
              ]} 
            />
          </View>
        </View>

        {/* Test Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Test Details</Text>
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Icon name="schedule" size={20} color="#666" />
              <Text style={styles.detailLabel}>Test Date:</Text>
              <Text style={styles.detailValue}>
                {new Date(results.testDate).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Icon name="timer" size={20} color="#666" />
              <Text style={styles.detailLabel}>Duration:</Text>
              <Text style={styles.detailValue}>{results.duration}</Text>
            </View>
            <View style={styles.detailRow}>
              <Icon name="verified" size={20} color="#4CAF50" />
              <Text style={styles.detailLabel}>Status:</Text>
              <Text style={[styles.detailValue, { color: '#4CAF50' }]}>
                {results.status}
              </Text>
            </View>
          </View>
        </View>

        {/* Metrics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance Metrics</Text>
          {results.metrics.map((metric, index) => (
            <MetricCard
              key={index}
              title={metric.name}
              value={metric.value}
              unit={metric.unit}
              score={metric.score}
              benchmark={metric.benchmark}
            />
          ))}
        </View>

        {/* AI Analysis */}
        {results.aiAnalysis && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>AI Analysis</Text>
            <View style={styles.analysisCard}>
              <Icon name="psychology" size={24} color="#9C27B0" />
              <View style={styles.analysisContent}>
                <Text style={styles.analysisTitle}>Performance Insights</Text>
                <Text style={styles.analysisText}>{results.aiAnalysis.insights}</Text>
                {results.aiAnalysis.recommendations && (
                  <View style={styles.recommendations}>
                    <Text style={styles.recommendationsTitle}>Recommendations:</Text>
                    {results.aiAnalysis.recommendations.map((rec, index) => (
                      <Text key={index} style={styles.recommendationItem}>
                        • {rec}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </View>
        )}

        {/* Progress Chart */}
        {results.historicalData && (
          <ProgressChart data={results.historicalData} />
        )}

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Tests')}
          >
            <Icon name="refresh" size={20} color="#007AFF" />
            <Text style={styles.actionButtonText}>Take Another Test</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Results')}
          >
            <Icon name="assessment" size={20} color="#4CAF50" />
            <Text style={styles.actionButtonText}>View All Results</Text>
          </TouchableOpacity>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E0E0E0',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  overallScoreCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
    marginBottom: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  overallScoreTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  overallScoreValue: {
    alignItems: 'center',
    marginBottom: 20,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  scoreLabel: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  scoreBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  scoreFill: {
    height: '100%',
    borderRadius: 4,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
    marginRight: 10,
    minWidth: 80,
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    flex: 1,
  },
  metricCard: {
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
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  metricTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  scoreBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  scoreText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  metricValue: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  valueText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  unitText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 5,
  },
  benchmarkText: {
    fontSize: 14,
    fontWeight: '500',
  },
  analysisCard: {
    flexDirection: 'row',
    backgroundColor: '#F3E5F5',
    borderRadius: 12,
    padding: 20,
    alignItems: 'flex-start',
  },
  analysisContent: {
    flex: 1,
    marginLeft: 15,
  },
  analysisTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#7B1FA2',
    marginBottom: 8,
  },
  analysisText: {
    fontSize: 14,
    color: '#424242',
    lineHeight: 20,
    marginBottom: 15,
  },
  recommendations: {
    marginTop: 10,
  },
  recommendationsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7B1FA2',
    marginBottom: 8,
  },
  recommendationItem: {
    fontSize: 14,
    color: '#424242',
    lineHeight: 20,
    marginBottom: 4,
  },
  chartContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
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
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 30,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
});

export default TestResultsScreen;
