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
import { TEST_TYPES, TEST_CATEGORIES } from '../../config/testTypes';

const { width } = Dimensions.get('window');

const TestScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [refreshing, setRefreshing] = useState(false);

  const categories = [
    { id: 'ALL', name: 'All Tests', icon: 'apps', color: '#007AFF' },
    ...Object.values(TEST_CATEGORIES),
  ];

  const getAllTests = () => {
    return Object.values(TEST_TYPES);
  };

  const getFilteredTests = () => {
    if (selectedCategory === 'ALL') {
      return getAllTests();
    }
    return TEST_CATEGORIES[selectedCategory]?.tests || [];
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => setRefreshing(false), 1000);
  };

  const TestCard = ({ test, onPress }) => (
    <TouchableOpacity style={styles.testCard} onPress={onPress}>
      <LinearGradient
        colors={['#FFFFFF', '#F8F9FA']}
        style={styles.testCardGradient}
      >
        <View style={styles.testCardHeader}>
          <View style={styles.testIconContainer}>
            <Icon name={test.icon} size={24} color="#007AFF" />
          </View>
          <View style={styles.testInfo}>
            <Text style={styles.testName}>{test.name}</Text>
            <Text style={styles.testDescription}>{test.description}</Text>
          </View>
          <Icon name="chevron-right" size={24} color="#CCCCCC" />
        </View>
        
        <View style={styles.testDetails}>
          <View style={styles.detailItem}>
            <Icon name="schedule" size={16} color="#666" />
            <Text style={styles.detailText}>{test.duration}</Text>
          </View>
          <View style={styles.detailItem}>
            <Icon name="trending-up" size={16} color="#666" />
            <Text style={styles.detailText}>{test.difficulty}</Text>
          </View>
          <View style={styles.detailItem}>
            <Icon name="videocam" size={16} color="#666" />
            <Text style={styles.detailText}>Video Required</Text>
          </View>
        </View>

        <View style={styles.testMetrics}>
          <Text style={styles.metricsTitle}>Measures:</Text>
          <Text style={styles.metricsText}>{test.metrics.join(', ')}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const CategoryButton = ({ category, isSelected, onPress }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        isSelected && styles.categoryButtonSelected,
        { backgroundColor: isSelected ? category.color : '#F8F9FA' }
      ]}
      onPress={onPress}
    >
      <Icon 
        name={category.icon} 
        size={20} 
        color={isSelected ? '#FFFFFF' : category.color} 
      />
      <Text style={[
        styles.categoryText,
        { color: isSelected ? '#FFFFFF' : category.color }
      ]}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#007AFF', '#0056CC']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Fitness Tests</Text>
        <Text style={styles.headerSubtitle}>Choose a test to begin your assessment</Text>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.categoriesContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((category) => (
              <CategoryButton
                key={category.id}
                category={category}
                isSelected={selectedCategory === category.id}
                onPress={() => setSelectedCategory(category.id)}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.testsContainer}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'ALL' ? 'All Available Tests' : `${TEST_CATEGORIES[selectedCategory]?.name} Tests`}
          </Text>
          
          {getFilteredTests().map((test) => (
            <TestCard
              key={test.id}
              test={test}
              onPress={() => navigation.navigate('TestInstructions', { testType: test })}
            />
          ))}
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Icon name="info" size={24} color="#007AFF" />
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Test Guidelines</Text>
              <Text style={styles.infoText}>
                • Ensure good lighting for video recording{'\n'}
                • Follow all safety precautions{'\n'}
                • Complete tests in proper sequence{'\n'}
                • Record from appropriate distance
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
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
  },
  categoriesContainer: {
    paddingVertical: 20,
  },
  categoriesScroll: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  categoryButtonSelected: {
    elevation: 4,
    shadowOpacity: 0.3,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  testsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  testCard: {
    marginBottom: 15,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  testCardGradient: {
    padding: 20,
    borderRadius: 12,
  },
  testCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  testIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  testInfo: {
    flex: 1,
  },
  testName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  testDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  testDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
  },
  testMetrics: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 15,
  },
  metricsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  metricsText: {
    fontSize: 12,
    color: '#666',
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 12,
    alignItems: 'flex-start',
  },
  infoContent: {
    flex: 1,
    marginLeft: 15,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#424242',
    lineHeight: 20,
  },
});

export default TestScreen;
