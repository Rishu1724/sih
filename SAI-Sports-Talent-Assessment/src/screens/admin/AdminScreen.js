import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import CustomCard from '../../components/CustomCard';
import { Colors, Gradients } from '../../constants/colors';

const AdminScreen = ({ navigation }) => {
  const adminActions = [
    {
      id: 'register-athlete',
      title: 'Register Athlete',
      subtitle: 'Add new athlete to the system',
      icon: 'account-plus',
      color: Colors.primary,
      onPress: () => navigation.navigate('AthleteRegistration'),
    },
    {
      id: 'submit-assessment',
      title: 'Submit Assessment',
      subtitle: 'Upload assessment videos',
      icon: 'video-plus',
      color: Colors.success,
      onPress: () => navigation.navigate('AssessmentSubmission'),
    },
    {
      id: 'view-assessments',
      title: 'View Assessments',
      subtitle: 'Manage all assessments',
      icon: 'clipboard-list',
      color: Colors.info,
      onPress: () => navigation.navigate('AssessmentList'),
    },
    {
      id: 'athlete-list',
      title: 'Athlete Directory',
      subtitle: 'View all registered athletes',
      icon: 'account-group',
      color: Colors.warning,
      onPress: () => {
        // TODO: Create athlete list screen
        alert('Athlete Directory - Coming Soon!');
      },
    },
    {
      id: 'rankings',
      title: 'Talent Rankings',
      subtitle: 'View performance rankings',
      icon: 'trophy-variant',
      color: Colors.accent,
      onPress: () => {
        // TODO: Create rankings screen
        alert('Talent Rankings - Coming Soon!');
      },
    },
    {
      id: 'reports',
      title: 'Generate Reports',
      subtitle: 'Export assessment reports',
      icon: 'file-chart',
      color: Colors.secondary,
      onPress: () => {
        // TODO: Create reports screen
        alert('Reports - Coming Soon!');
      },
    },
  ];

  const quickStats = [
    { label: 'Total Athletes', value: '156', icon: 'account-group' },
    { label: 'Pending Assessments', value: '23', icon: 'clock-outline' },
    { label: 'Completed Today', value: '8', icon: 'check-circle' },
    { label: 'Processing', value: '5', icon: 'loading' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={Gradients.primary} style={styles.headerGradient}>
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <MaterialCommunityIcons
                name="shield-account"
                size={40}
                color={Colors.white}
              />
              <Text style={styles.headerTitle}>Admin Panel</Text>
              <Text style={styles.headerSubtitle}>
                Sports Talent Assessment Management
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Quick Stats */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Quick Overview</Text>
            <View style={styles.statsGrid}>
              {quickStats.map((stat, index) => (
                <View key={index} style={styles.statCard}>
                  <MaterialCommunityIcons
                    name={stat.icon}
                    size={24}
                    color={Colors.primary}
                  />
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Admin Actions */}
          <View style={styles.actionsSection}>
            <Text style={styles.sectionTitle}>Management Tools</Text>
            <View style={styles.actionsGrid}>
              {adminActions.map((action) => (
                <CustomCard
                  key={action.id}
                  style={styles.actionCard}
                  onPress={action.onPress}
                >
                  <View style={styles.actionContent}>
                    <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                      <MaterialCommunityIcons
                        name={action.icon}
                        size={28}
                        color={Colors.white}
                      />
                    </View>
                    <View style={styles.actionText}>
                      <Text style={styles.actionTitle}>{action.title}</Text>
                      <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                    </View>
                    <MaterialCommunityIcons
                      name="chevron-right"
                      size={24}
                      color={Colors.gray}
                    />
                  </View>
                </CustomCard>
              ))}
            </View>
          </View>

          {/* Recent Activity */}
          <View style={styles.recentSection}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <CustomCard style={styles.activityCard}>
              <View style={styles.activityItem}>
                <MaterialCommunityIcons
                  name="account-plus"
                  size={20}
                  color={Colors.success}
                />
                <Text style={styles.activityText}>
                  New athlete registered - John Doe
                </Text>
                <Text style={styles.activityTime}>2h ago</Text>
              </View>
              <View style={styles.activityDivider} />
              <View style={styles.activityItem}>
                <MaterialCommunityIcons
                  name="video-plus"
                  size={20}
                  color={Colors.info}
                />
                <Text style={styles.activityText}>
                  Assessment submitted - Push-ups test
                </Text>
                <Text style={styles.activityTime}>4h ago</Text>
              </View>
              <View style={styles.activityDivider} />
              <View style={styles.activityItem}>
                <MaterialCommunityIcons
                  name="check-circle"
                  size={20}
                  color={Colors.success}
                />
                <Text style={styles.activityText}>
                  Assessment evaluated - Score: 85/100
                </Text>
                <Text style={styles.activityTime}>6h ago</Text>
              </View>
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
    padding: 15,
    width: '48%',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.gray,
    textAlign: 'center',
    marginTop: 4,
  },
  actionsSection: {
    marginBottom: 30,
  },
  actionsGrid: {
    gap: 12,
  },
  actionCard: {
    marginBottom: 0,
  },
  actionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  actionText: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 14,
    color: Colors.gray,
  },
  recentSection: {
    marginBottom: 20,
  },
  activityCard: {
    padding: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  activityText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    marginLeft: 12,
  },
  activityTime: {
    fontSize: 12,
    color: Colors.gray,
  },
  activityDivider: {
    height: 1,
    backgroundColor: Colors.lightGray,
    marginVertical: 8,
  },
});

export default AdminScreen;