import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Colors, Gradients } from '../../constants/colors';
import { API_CONFIG } from '../../config/api';

const TalentRankingsScreen = ({ navigation }) => {
  const [rankings, setRankings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('overall'); // overall, sit-ups, push-ups, etc.

  const assessmentTypes = [
    { value: 'overall', label: 'Overall' },
    { value: 'sit-ups', label: 'Sit-ups' },
    { value: 'push-ups', label: 'Push-ups' },
    { value: 'vertical-jump', label: 'Vertical Jump' },
    { value: 'sprint', label: 'Sprint' },
    { value: 'endurance', label: 'Endurance' },
  ];

  useEffect(() => {
    fetchRankings();
  }, [filter]);

  const fetchRankings = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      // Fetch athletes and their assessment data
      const athletesResponse = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ATHLETES}`);
      const athletesResult = await athletesResponse.json();
      
      const assessmentsResponse = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ASSESSMENTS}`);
      const assessmentsResult = await assessmentsResponse.json();

      if (athletesResult.success && assessmentsResult.success) {
        const athletes = athletesResult.data || [];
        const assessments = assessmentsResult.data || [];

        // Process rankings based on filter
        const processedRankings = calculateRankings(athletes, assessments, filter);
        setRankings(processedRankings);
      }
    } catch (error) {
      console.error('Fetch rankings error:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const calculateRankings = (athletes, assessments, filterType) => {
    const athleteScores = athletes.map(athlete => {
      const athleteAssessments = assessments.filter(
        assessment => assessment.athleteId === athlete._id && 
        assessment.status === 'Evaluated'
      );

      let score = 0;
      let assessmentCount = 0;

      if (filterType === 'overall') {
        // Calculate overall average score
        const totalScore = athleteAssessments.reduce((sum, assessment) => {
          if (assessment.evaluation && assessment.evaluation.score) {
            assessmentCount++;
            return sum + assessment.evaluation.score;
          }
          return sum;
        }, 0);
        score = assessmentCount > 0 ? totalScore / assessmentCount : 0;
      } else {
        // Calculate score for specific assessment type
        const specificAssessments = athleteAssessments.filter(
          assessment => assessment.assessmentType === filterType
        );
        if (specificAssessments.length > 0) {
          const bestAssessment = specificAssessments.reduce((best, current) => 
            (current.evaluation?.score || 0) > (best.evaluation?.score || 0) ? current : best
          );
          score = bestAssessment.evaluation?.score || 0;
          assessmentCount = specificAssessments.length;
        }
      }

      return {
        ...athlete,
        score: Math.round(score * 100) / 100,
        assessmentCount,
        hasData: assessmentCount > 0
      };
    });

    // Sort by score (descending) and add rank
    return athleteScores
      .filter(athlete => athlete.hasData)
      .sort((a, b) => b.score - a.score)
      .map((athlete, index) => ({
        ...athlete,
        rank: index + 1
      }));
  };

  const onRefresh = () => {
    fetchRankings(true);
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return Colors.warning; // Gold
      case 2: return '#C0C0C0'; // Silver
      case 3: return '#CD7F32'; // Bronze
      default: return Colors.gray;
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return 'trophy';
      case 2: return 'medal';
      case 3: return 'medal-outline';
      default: return 'numeric-' + Math.min(rank, 9);
    }
  };

  const renderRankingItem = ({ item }) => (
    <View style={styles.rankingCard}>
      <View style={styles.rankSection}>
        <View style={[styles.rankBadge, { backgroundColor: getRankColor(item.rank) }]}>
          <MaterialCommunityIcons
            name={getRankIcon(item.rank)}
            size={20}
            color={Colors.white}
          />
        </View>
        <Text style={styles.rankNumber}>#{item.rank}</Text>
      </View>

      <View style={styles.athleteSection}>
        <View style={styles.athleteAvatar}>
          <MaterialCommunityIcons
            name="account"
            size={24}
            color={Colors.primary}
          />
        </View>
        <View style={styles.athleteInfo}>
          <Text style={styles.athleteName}>{item.name}</Text>
          <Text style={styles.athleteLocation}>
            {item.district}, {item.state}
          </Text>
          <Text style={styles.athleteDetails}>
            Age: {item.age} • Assessments: {item.assessmentCount}
          </Text>
        </View>
      </View>

      <View style={styles.scoreSection}>
        <Text style={styles.scoreValue}>{item.score}</Text>
        <Text style={styles.scoreLabel}>
          {filter === 'overall' ? 'Avg Score' : 'Best Score'}
        </Text>
      </View>
    </View>
  );

  const FilterButton = ({ title, value, active }) => (
    <TouchableOpacity
      style={[styles.filterButton, active && styles.filterButtonActive]}
      onPress={() => setFilter(value)}
    >
      <Text style={[styles.filterButtonText, active && styles.filterButtonTextActive]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={Gradients.primary} style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.white} />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <MaterialCommunityIcons name="trophy-variant" size={32} color={Colors.white} />
            <Text style={styles.headerTitle}>Talent Rankings</Text>
            <Text style={styles.headerSubtitle}>Top performing athletes</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          <FlatList
            data={assessmentTypes}
            renderItem={({ item }) => (
              <FilterButton
                title={item.label}
                value={item.value}
                active={filter === item.value}
              />
            )}
            keyExtractor={(item) => item.value}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterList}
          />
        </View>

        {/* Rankings List */}
        <FlatList
          data={rankings}
          renderItem={renderRankingItem}
          keyExtractor={(item) => item._id}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[Colors.primary]}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons
                name="trophy-broken"
                size={64}
                color={Colors.gray}
              />
              <Text style={styles.emptyTitle}>No Rankings Available</Text>
              <Text style={styles.emptyText}>
                {filter === 'overall'
                  ? 'No athletes have completed assessments yet.'
                  : `No athletes have completed ${filter.replace('-', ' ')} assessments yet.`
                }
              </Text>
            </View>
          }
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  backButton: {
    marginRight: 15,
  },
  headerTextContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
    marginTop: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  filterContainer: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
    paddingVertical: 15,
  },
  filterList: {
    paddingHorizontal: 20,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: Colors.lightGray,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
  },
  filterButtonText: {
    fontSize: 14,
    color: Colors.gray,
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: Colors.white,
  },
  listContainer: {
    padding: 20,
  },
  rankingCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  rankSection: {
    alignItems: 'center',
    marginRight: 16,
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  rankNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.text,
  },
  athleteSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  athleteAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  athleteInfo: {
    flex: 1,
  },
  athleteName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  athleteLocation: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 2,
  },
  athleteDetails: {
    fontSize: 11,
    color: Colors.gray,
    marginTop: 2,
  },
  scoreSection: {
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  scoreLabel: {
    fontSize: 10,
    color: Colors.gray,
    marginTop: 2,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.gray,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});

export default TalentRankingsScreen;