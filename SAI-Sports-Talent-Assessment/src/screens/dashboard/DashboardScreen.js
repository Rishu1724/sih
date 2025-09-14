import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import CustomCard from '../../components/CustomCard';
import CustomButton from '../../components/CustomButton';
import { Colors, Gradients } from '../../constants/colors';
import { API_CONFIG } from '../../config/api';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
  const [stats, setStats] = useState({
    totalAthletes: 0,
    totalAssessments: 0,
    pendingEvaluations: 0,
    completedToday: 0,
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch athletes
      const athletesResponse = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ATHLETES}`);
      const athletesResult = await athletesResponse.json();
      
      // Fetch assessments
      const assessmentsResponse = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ASSESSMENTS}`);
      const assessmentsResult = await assessmentsResponse.json();
      
      if (athletesResult.success && assessmentsResult.success) {
        const athletes = athletesResult.data || [];
        const assessments = assessmentsResult.data || [];
        
        const pendingEvaluations = assessments.filter(a => a.status === 'Pending').length;
        const today = new Date().toDateString();
        const completedToday = assessments.filter(a => 
          new Date(a.submissionDate).toDateString() === today
        ).length;
        
        setStats({
          totalAthletes: athletes.length,
          totalAssessments: assessments.length,
          pendingEvaluations,
          completedToday,
        });
        
        // Set recent activities
        const recent = assessments
          .sort((a, b) => new Date(b.submissionDate) - new Date(a.submissionDate))
          .slice(0, 5);
        setRecentActivities(recent);
      }
    } catch (error) {
      console.error('Dashboard data fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const dashboardActions = [
    {
      id: 'register-athlete',
      title: 'Register Athlete',
      subtitle: 'Add new talent to the system',
      icon: 'account-plus',
      color: Colors.primary,
      onPress: () => navigation.navigate('AthleteRegistration'),
    },
    {
      id: 'submit-assessment',
      title: 'Submit Assessment',
      subtitle: 'Upload performance videos',
      icon: 'video-plus',
      color: Colors.success,
      onPress: () => navigation.navigate('AssessmentSubmission'),
    },
    {
      id: 'view-assessments',
      title: 'View Assessments',
      subtitle: 'Review and evaluate submissions',
      icon: 'clipboard-list',
      color: Colors.info,
      onPress: () => navigation.navigate('AssessmentList'),
    },
    {
      id: 'talent-rankings',
      title: 'Talent Rankings',
      subtitle: 'View performance leaderboard',
      icon: 'trophy-variant',
      color: Colors.warning,
      onPress: () => navigation.navigate('TalentRankings'),
    },
  ];

  const StatCard = ({ title, value, icon, color }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statContent}>
        <View>
          <Text style={styles.statValue}>{value}</Text>
          <Text style={styles.statTitle}>{title}</Text>
        </View>
        <View style={[styles.statIcon, { backgroundColor: color }]}>
          <MaterialCommunityIcons name={icon} size={24} color={Colors.white} />
        </View>
      </View>
    </View>
  );

  const ActivityItem = ({ activity }) => (
    <View style={styles.activityItem}>
      <View style={styles.activityIcon}>
        <MaterialCommunityIcons
          name={getActivityIcon(activity.status)}
          size={16}
          color={getActivityColor(activity.status)}
        />
      </View>
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle}>
          {activity.assessmentType?.replace('-', ' ')?.toUpperCase()} Assessment
        </Text>
        <Text style={styles.activitySubtitle}>
          Athlete ID: {activity.athleteId} • {formatDate(activity.submissionDate)}
        </Text>
      </View>
      <View style={[styles.activityStatus, { backgroundColor: getActivityColor(activity.status) }]}>
        <Text style={styles.activityStatusText}>{activity.status}</Text>
      </View>
    </View>
  );

  const getActivityIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'processing': return 'loading';
      case 'pending': return 'clock-outline';
      case 'evaluated': return 'check-circle';
      default: return 'help-circle';
    }
  };

  const getActivityColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'processing': return Colors.warning;
      case 'pending': return Colors.info;
      case 'evaluated': return Colors.success;
      default: return Colors.gray;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={Gradients.primary} style={styles.headerGradient}>
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <MaterialCommunityIcons
                name="view-dashboard"
                size={40}
                color={Colors.white}
              />
              <Text style={styles.headerTitle}>SAI Dashboard</Text>
              <Text style={styles.headerSubtitle}>
                Sports Talent Assessment Overview
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Statistics */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Overview Statistics</Text>
            <View style={styles.statsGrid}>
              <StatCard
                title="Total Athletes"
                value={stats.totalAthletes}
                icon="account-group"
                color={Colors.primary}
              />
              <StatCard
                title="Total Assessments"
                value={stats.totalAssessments}
                icon="clipboard-list"
                color={Colors.success}
              />
              <StatCard
                title="Pending Reviews"
                value={stats.pendingEvaluations}
                icon="clock-outline"
                color={Colors.warning}
              />
              <StatCard
                title="Completed Today"
                value={stats.completedToday}
                icon="check-circle"
                color={Colors.info}
              />
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.actionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              {dashboardActions.map((action) => (
                <TouchableOpacity
                  key={action.id}
                  style={styles.actionCard}
                  onPress={action.onPress}
                >
                  <LinearGradient
                    colors={[action.color, action.color + '80']}
                    style={styles.actionGradient}
                  >
                    <MaterialCommunityIcons
                      name={action.icon}
                      size={32}
                      color={Colors.white}
                    />
                    <Text style={styles.actionTitle}>{action.title}</Text>
                    <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Recent Activities */}
          <View style={styles.recentSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Activities</Text>
              <TouchableOpacity onPress={() => navigation.navigate('AssessmentList')}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            <CustomCard style={styles.activitiesCard}>
              {recentActivities.length > 0 ? (
                recentActivities.map((activity, index) => (
                  <View key={activity.id || index}>
                    <ActivityItem activity={activity} />
                    {index < recentActivities.length - 1 && (
                      <View style={styles.activityDivider} />
                    )}
                  </View>
                ))
              ) : (
                <View style={styles.emptyActivities}>
                  <MaterialCommunityIcons
                    name="clipboard-text-off"
                    size={48}
                    color={Colors.gray}
                  />
                  <Text style={styles.emptyText}>No recent activities</Text>
                </View>
              )}
            </CustomCard>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  headerGradient: {
    paddingBottom: 30,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.white,
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 16,
    color: Colors.white,
    opacity: 0.9,
    marginTop: 5,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
    marginTop: -20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  viewAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  statsSection: {
    marginBottom: 30,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  statTitle: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 4,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionsSection: {
    marginBottom: 30,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionGradient: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.white,
    marginTop: 8,
    textAlign: 'center',
  },
  actionSubtitle: {
    fontSize: 12,
    color: Colors.white,
    opacity: 0.9,
    marginTop: 4,
    textAlign: 'center',
  },
  recentSection: {
    marginBottom: 20,
  },
  activitiesCard: {
    padding: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  activitySubtitle: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 2,
  },
  activityStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activityStatusText: {
    fontSize: 10,
    color: Colors.white,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  activityDivider: {
    height: 1,
    backgroundColor: Colors.lightGray,
    marginVertical: 8,
  },
  emptyActivities: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.gray,
    marginTop: 12,
  },
});

export default DashboardScreen;