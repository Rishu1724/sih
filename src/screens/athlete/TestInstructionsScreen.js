import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { testAPI } from '../../services/api';

const { width, height } = Dimensions.get('window');

const TestInstructionsScreen = ({ route, navigation }) => {
  const { testType } = route.params;
  const [instructions, setInstructions] = useState(testType.instructions || []);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadDetailedInstructions();
  }, []);

  const loadDetailedInstructions = async () => {
    try {
      setIsLoading(true);
      const response = await testAPI.getTestInstructions(testType.id);
      if (response.data.instructions) {
        setInstructions(response.data.instructions);
      }
    } catch (error) {
      console.error('Error loading instructions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartTest = () => {
    Alert.alert(
      'Ready to Start?',
      `You are about to start the ${testType.name}. Make sure you have:\n\n• Good lighting\n• Proper space\n• Camera ready\n• Timer/counter ready`,
      [
        { text: 'Not Ready', style: 'cancel' },
        { 
          text: 'Start Test', 
          style: 'default',
          onPress: () => navigation.navigate('VideoRecording', { testType })
        }
      ]
    );
  };

  const InstructionStep = ({ step, index }) => (
    <View style={styles.instructionStep}>
      <View style={styles.stepNumber}>
        <Text style={styles.stepNumberText}>{index + 1}</Text>
      </View>
      <Text style={styles.stepText}>{step}</Text>
    </View>
  );

  const RequirementCard = ({ icon, title, description, required = true }) => (
    <View style={styles.requirementCard}>
      <View style={styles.requirementIcon}>
        <Icon name={icon} size={24} color={required ? '#4CAF50' : '#FF9800'} />
      </View>
      <View style={styles.requirementContent}>
        <Text style={styles.requirementTitle}>{title}</Text>
        <Text style={styles.requirementDescription}>{description}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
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
          <Text style={styles.headerTitle}>{testType.name}</Text>
          <Text style={styles.headerSubtitle}>Test Instructions</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.testInfoCard}>
          <View style={styles.testIconContainer}>
            <Icon name={testType.icon} size={32} color="#007AFF" />
          </View>
          <View style={styles.testInfo}>
            <Text style={styles.testDescription}>{testType.description}</Text>
            <View style={styles.testDetails}>
              <View style={styles.detailItem}>
                <Icon name="schedule" size={16} color="#666" />
                <Text style={styles.detailText}>{testType.duration}</Text>
              </View>
              <View style={styles.detailItem}>
                <Icon name="trending-up" size={16} color="#666" />
                <Text style={styles.detailText}>{testType.difficulty}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Test Requirements</Text>
          <RequirementCard
            icon="videocam"
            title="Video Recording"
            description="Record your entire test performance for AI analysis"
            required={testType.videoRequired}
          />
          {testType.timerRequired && (
            <RequirementCard
              icon="timer"
              title="Timer"
              description={`Complete the test within ${testType.duration} seconds`}
              required={true}
            />
          )}
          {testType.counterRequired && (
            <RequirementCard
              icon="add-circle"
              title="Counter"
              description="Count repetitions accurately during the test"
              required={true}
            />
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Step-by-Step Instructions</Text>
          {instructions.map((instruction, index) => (
            <InstructionStep
              key={index}
              step={instruction}
              index={index}
            />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Guidelines</Text>
          <View style={styles.safetyCard}>
            <Icon name="security" size={24} color="#FF5722" />
            <View style={styles.safetyContent}>
              <Text style={styles.safetyTitle}>Important Safety Notes</Text>
              <Text style={styles.safetyText}>
                • Ensure you have adequate space and clear the area{'\n'}
                • Warm up properly before starting{'\n'}
                • Stop immediately if you feel pain or discomfort{'\n'}
                • Have water nearby for hydration{'\n'}
                • Follow proper form to avoid injury
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What We Measure</Text>
          <View style={styles.metricsContainer}>
            {testType.metrics.map((metric, index) => (
              <View key={index} style={styles.metricItem}>
                <Icon name="check-circle" size={16} color="#4CAF50" />
                <Text style={styles.metricText}>{metric.replace('_', ' ').toUpperCase()}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tips for Best Results</Text>
          <View style={styles.tipsCard}>
            <Icon name="lightbulb" size={24} color="#FFC107" />
            <View style={styles.tipsContent}>
              <Text style={styles.tipsText}>
                • Record from a stable position{'\n'}
                • Ensure good lighting and clear view{'\n'}
                • Follow instructions precisely{'\n'}
                • Maintain consistent pace{'\n'}
                • Stay focused throughout the test
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.startButton}
          onPress={handleStartTest}
          disabled={isLoading}
        >
          <LinearGradient
            colors={['#4CAF50', '#45A049']}
            style={styles.startButtonGradient}
          >
            <Icon name="play-arrow" size={24} color="#FFFFFF" />
            <Text style={styles.startButtonText}>Start Test</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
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
  },
  testInfoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
    marginBottom: 20,
    flexDirection: 'row',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  testIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  testInfo: {
    flex: 1,
  },
  testDescription: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
    lineHeight: 22,
  },
  testDetails: {
    flexDirection: 'row',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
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
  instructionStep: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepNumberText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  requirementCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  requirementIcon: {
    marginRight: 15,
  },
  requirementContent: {
    flex: 1,
  },
  requirementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  requirementDescription: {
    fontSize: 14,
    color: '#666',
  },
  safetyCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 15,
    alignItems: 'flex-start',
  },
  safetyContent: {
    flex: 1,
    marginLeft: 15,
  },
  safetyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 8,
  },
  safetyText: {
    fontSize: 14,
    color: '#BF360C',
    lineHeight: 20,
  },
  metricsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 10,
    marginBottom: 10,
  },
  metricText: {
    fontSize: 12,
    color: '#2E7D32',
    marginLeft: 5,
    fontWeight: '500',
  },
  tipsCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFDE7',
    borderRadius: 12,
    padding: 15,
    alignItems: 'flex-start',
  },
  tipsContent: {
    flex: 1,
    marginLeft: 15,
  },
  tipsText: {
    fontSize: 14,
    color: '#F57F17',
    lineHeight: 20,
  },
  footer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  startButton: {
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  startButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default TestInstructionsScreen;
