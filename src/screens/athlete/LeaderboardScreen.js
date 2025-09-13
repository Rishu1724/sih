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
import { athleteAPI } from '../../services/api';

const { width } = Dimensions.get('window');

const LeaderboardScreen = ({ navigation }) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('overall');
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [userRank, setUserRank] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const categories = [
    { id: 'overall', name: 'Overall', icon: 'emoji-events' },
    { id: 'vertical_jump', name: 'Vertical Jump', icon: 'keyboard-arrow-up' },
    { id: 'sit_ups', name: 'Sit-ups', icon: 'fitness-center' },
    { id: 'shuttle_run', name: 'Shuttle Run', icon: 'swap-horiz' },
    { id: 'endurance_run', name: 'Endurance Run', icon: 'directions-run' },
  ];

  const periods = [
    { id: 'all', name: 'All Time' },
    { id: 'month', name: 'This Month' },
    { id: 'week', name: 'This Week' },
  ];

  useEffect(() => {
    loadLeaderboard();
  }, [selectedCategory, selectedPeriod]);

  const loadLeaderboard = async () => {
    try {
      const response = await athleteAPI.getLeaderboard(selectedCategory);
      setLeaderboard(response.data.leaderboard);
      setUserRank(response.data.userRank);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadLeaderboard();
    setRefreshing(false);
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return '#FFD700';
      case 2: return '#C0C0C0';
      case 3: return '#CD7F32';
      default: return '#666';
    }
  };

  const LeaderboardItem = ({ item, rank, isCurrentUser = false }) => (
    <View style={[styles.leaderboardItem, isCurrentUser && styles.currentUserItem]}>
      <View style={styles.rankContainer}>
        <Text style={[styles.rankText, { color: getRankColor(rank) }]}>
          {getRankIcon(rank)}
        </Text>
      </View>
      
      <View style={styles.userInfo}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {item.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.userDetails}>
          <Text style={[styles.userName, isCurrentUser && styles.currentUserName]}>
            {item.name}
            {isCurrentUser && ' (You)'}
          </Text>
          <Text style={styles.userLocation}>{item.location}</Text>
        </View>
      </View>
      
      <View style={styles.scoreContainer}>
        <Text style={[styles.scoreText, isCurrentUser && styles.currentUserScore]}>
          {item.score}
        </Text>
        <Text style={styles.scoreUnit}>{item.unit}</Text>
      </View>
      
      {rank <= 3 && (
        <View style={[styles.trophyIcon, { backgroundColor: getRankColor(rank) }]}>
          <Icon name="emoji-events" size={16} color="#FFFFFF" />
        </View>
      )}
    </View>
  );

  const CategoryFilter = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.categoryFilter}
      contentContainerStyle={styles.categoryFilterContent}
    >
      {categories.map((category) => (
        <TouchableOpacity
          key={category.id}
          style={[
            styles.categoryButton,
            selectedCategory === category.id && styles.categoryButtonSelected
          ]}
          onPress={() => setSelectedCategory(category.id)}
        >
          <Icon 
            name={category.icon} 
            size={20} 
            color={selectedCategory === category.id ? '#FFFFFF' : '#007AFF'} 
          />
          <Text style={[
            styles.categoryButtonText,
            selectedCategory === category.id && styles.categoryButtonTextSelected
          ]}>
            {category.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const PeriodFilter = () => (
    <View style={styles.periodFilter}>
      {periods.map((period) => (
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
            {period.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const TopThreePodium = () => {
    const topThree = leaderboard.slice(0, 3);
    if (topThree.length < 3) return null;

    return (
      <View style={styles.podiumContainer}>
        <Text style={styles.podiumTitle}>Top Performers</Text>
        <View style={styles.podium}>
          {/* 2nd Place */}
          {topThree[1] && (
            <View style={[styles.podiumItem, styles.podiumSecond]}>
              <View style={[styles.podiumAvatar, { backgroundColor: '#C0C0C0' }]}>
                <Text style={styles.podiumAvatarText}>
                  {topThree[1].name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <Text style={styles.podiumName}>{topThree[1].name}</Text>
              <Text style={styles.podiumScore}>{topThree[1].score}</Text>
              <Text style={styles.podiumRank}>2nd</Text>
            </View>
          )}
          
          {/* 1st Place */}
          {topThree[0] && (
            <View style={[styles.podiumItem, styles.podiumFirst]}>
              <View style={[styles.podiumAvatar, { backgroundColor: '#FFD700' }]}>
                <Text style={styles.podiumAvatarText}>
                  {topThree[0].name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <Text style={styles.podiumName}>{topThree[0].name}</Text>
              <Text style={styles.podiumScore}>{topThree[0].score}</Text>
              <Text style={styles.podiumRank}>1st</Text>
            </View>
          )}
          
          {/* 3rd Place */}
          {topThree[2] && (
            <View style={[styles.podiumItem, styles.podiumThird]}>
              <View style={[styles.podiumAvatar, { backgroundColor: '#CD7F32' }]}>
                <Text style={styles.podiumAvatarText}>
                  {topThree[2].name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <Text style={styles.podiumName}>{topThree[2].name}</Text>
              <Text style={styles.podiumScore}>{topThree[2].score}</Text>
              <Text style={styles.podiumRank}>3rd</Text>
            </View>
          )}
        </View>
      </View>
    );
  };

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
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Leaderboard</Text>
          <Text style={styles.headerSubtitle}>See how you rank</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* User Rank Card */}
        {userRank && (
          <View style={styles.userRankCard}>
            <View style={styles.userRankHeader}>
              <Text style={styles.userRankTitle}>Your Rank</Text>
              <Text style={styles.userRankNumber}>#{userRank.rank}</Text>
            </View>
            <View style={styles.userRankDetails}>
              <Text style={styles.userRankScore}>{userRank.score}</Text>
              <Text style={styles.userRankCategory}>
                {categories.find(c => c.id === selectedCategory)?.name}
              </Text>
            </View>
          </View>
        )}

        {/* Category Filter */}
        <CategoryFilter />

        {/* Period Filter */}
        <PeriodFilter />

        {/* Top Three Podium */}
        <TopThreePodium />

        {/* Full Leaderboard */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Full Rankings</Text>
          {leaderboard.length > 0 ? (
            leaderboard.map((item, index) => (
              <LeaderboardItem
                key={index}
                item={item}
                rank={index + 1}
                isCurrentUser={item.isCurrentUser}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Icon name="leaderboard" size={48} color="#CCCCCC" />
              <Text style={styles.emptyStateText}>No rankings available</Text>
              <Text style={styles.emptyStateSubtext}>
                Complete some tests to see rankings
              </Text>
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
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  userRankCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  userRankHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  userRankTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  userRankNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  userRankDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userRankScore: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  userRankCategory: {
    fontSize: 14,
    color: '#666',
  },
  categoryFilter: {
    marginBottom: 20,
  },
  categoryFilterContent: {
    paddingRight: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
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
    backgroundColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
    color: '#007AFF',
  },
  categoryButtonTextSelected: {
    color: '#FFFFFF',
  },
  periodFilter: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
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
  podiumContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  podiumTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  podium: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  podiumItem: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  podiumFirst: {
    order: 2,
  },
  podiumSecond: {
    order: 1,
  },
  podiumThird: {
    order: 3,
  },
  podiumAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  podiumAvatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  podiumName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  podiumScore: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 5,
  },
  podiumRank: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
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
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  currentUserItem: {
    borderWidth: 2,
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  rankContainer: {
    width: 40,
    alignItems: 'center',
  },
  rankText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 15,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  currentUserName: {
    color: '#007AFF',
  },
  userLocation: {
    fontSize: 12,
    color: '#666',
  },
  scoreContainer: {
    alignItems: 'flex-end',
  },
  scoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  currentUserScore: {
    color: '#007AFF',
  },
  scoreUnit: {
    fontSize: 12,
    color: '#666',
  },
  trophyIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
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
    textAlign: 'center',
  },
});

export default LeaderboardScreen;
