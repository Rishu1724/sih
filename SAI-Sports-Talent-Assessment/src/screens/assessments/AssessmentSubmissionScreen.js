import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';

import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import CustomPicker from '../../components/CustomPicker';
import { Colors, Gradients } from '../../constants/colors';
import { API_CONFIG } from '../../config/api';

const AssessmentSubmissionScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    athleteId: '',
    assessmentType: '',
    videoFile: null,
    metadata: {
      deviceInfo: '',
      duration: 0,
      fileSize: 0
    }
  });

  const [athletes, setAthletes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingAthletes, setLoadingAthletes] = useState(true);

  // Assessment types
  const assessmentTypes = [
    { label: 'Sit-ups - Core strength assessment', value: 'sit-ups' },
    { label: 'Push-ups - Upper body strength assessment', value: 'push-ups' },
    { label: 'Vertical Jump - Explosive leg power assessment', value: 'vertical-jump' },
    { label: 'Sprint - Speed and acceleration assessment', value: 'sprint' },
    { label: 'Endurance Run - Cardiovascular endurance assessment', value: 'endurance' }
  ];

  useEffect(() => {
    fetchAthletes();
  }, []);

  const fetchAthletes = async () => {
    try {
      setLoadingAthletes(true);
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ATHLETES}`);
      const result = await response.json();
      
      if (result.success) {
        setAthletes(result.data || []);
      } else {
        Alert.alert('Error', 'Failed to fetch athletes');
      }
    } catch (error) {
      console.error('Fetch athletes error:', error);
      Alert.alert('Error', 'Failed to fetch athletes');
    } finally {
      setLoadingAthletes(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleVideoSelect = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'video/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        const file = result.assets[0];
        setFormData(prev => ({
          ...prev,
          videoFile: file,
          metadata: {
            ...prev.metadata,
            fileSize: file.size || 0,
            deviceInfo: Platform.OS + ' ' + Platform.Version
          }
        }));
        Alert.alert('Success', `Video selected: ${file.name}`);
      }
    } catch (error) {
      console.error('Video selection error:', error);
      Alert.alert('Error', 'Failed to select video file');
    }
  };

  const validateForm = () => {
    if (!formData.athleteId) {
      Alert.alert('Validation Error', 'Please select an athlete');
      return false;
    }
    
    if (!formData.assessmentType) {
      Alert.alert('Validation Error', 'Please select an assessment type');
      return false;
    }
    
    if (!formData.videoFile) {
      Alert.alert('Validation Error', 'Please select a video file');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    
    try {
      // Create FormData for file upload
      const submitData = new FormData();
      submitData.append('athleteId', formData.athleteId);
      submitData.append('assessmentType', formData.assessmentType);
      submitData.append('metadata', JSON.stringify(formData.metadata));
      
      if (formData.videoFile) {
        submitData.append('video', {
          uri: formData.videoFile.uri,
          type: formData.videoFile.mimeType || 'video/mp4',
          name: formData.videoFile.name || 'assessment_video.mp4'
        });
      }

      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ASSESSMENT_SUBMIT}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: submitData,
      });

      const result = await response.json();
      
      if (result.success) {
        Alert.alert(
          'Success', 
          'Assessment submitted successfully! AI processing has started.',
          [
            {
              text: 'OK',
              onPress: () => {
                // Reset form
                setFormData({
                  athleteId: '',
                  assessmentType: '',
                  videoFile: null,
                  metadata: {
                    deviceInfo: '',
                    duration: 0,
                    fileSize: 0
                  }
                });
                navigation.goBack();
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Submission error:', error);
      Alert.alert('Error', 'Failed to submit assessment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedAthlete = athletes.find(athlete => athlete._id === formData.athleteId);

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
            <MaterialCommunityIcons name="video-plus" size={32} color={Colors.white} />
            <Text style={styles.headerTitle}>Submit Assessment</Text>
            <Text style={styles.headerSubtitle}>Upload performance video for evaluation</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <CustomPicker
            label="Select Athlete"
            value={formData.athleteId}
            onValueChange={(value) => handleInputChange('athleteId', value)}
            items={athletes.map(athlete => ({
              label: `${athlete.name} - ${athlete.email}`,
              value: athlete._id
            }))}
            placeholder="Choose an athlete..."
            loading={loadingAthletes}
            error={!formData.athleteId && 'Please select an athlete'}
          />

          {selectedAthlete && (
            <View style={styles.athleteInfo}>
              <Text style={styles.athleteInfoTitle}>Selected Athlete Details</Text>
              <Text style={styles.athleteInfoText}>
                <Text style={styles.athleteInfoLabel}>Name: </Text>
                {selectedAthlete.name}
              </Text>
              <Text style={styles.athleteInfoText}>
                <Text style={styles.athleteInfoLabel}>Age: </Text>
                {selectedAthlete.age}
              </Text>
              <Text style={styles.athleteInfoText}>
                <Text style={styles.athleteInfoLabel}>Location: </Text>
                {selectedAthlete.district}, {selectedAthlete.state}
              </Text>
              <Text style={styles.athleteInfoText}>
                <Text style={styles.athleteInfoLabel}>Email: </Text>
                {selectedAthlete.email}
              </Text>
            </View>
          )}

          <CustomPicker
            label="Assessment Type"
            value={formData.assessmentType}
            onValueChange={(value) => handleInputChange('assessmentType', value)}
            items={assessmentTypes}
            placeholder="Choose assessment type..."
            error={!formData.assessmentType && 'Please select an assessment type'}
          />

          <View style={styles.videoUploadContainer}>
            <Text style={styles.inputLabel}>Video Upload</Text>
            <TouchableOpacity
              style={styles.videoUploadButton}
              onPress={handleVideoSelect}
              disabled={loading}
            >
              <MaterialCommunityIcons 
                name="cloud-upload" 
                size={32} 
                color={formData.videoFile ? Colors.success : Colors.primary} 
              />
              <Text style={styles.videoUploadText}>
                {formData.videoFile ? 'Video Selected' : 'Select Video File'}
              </Text>
              {formData.videoFile && (
                <Text style={styles.videoFileName}>
                  {formData.videoFile.name}
                </Text>
              )}
            </TouchableOpacity>
            <Text style={styles.videoUploadHint}>
              Supported formats: MP4, MOV, AVI. Max size: 100MB
            </Text>
          </View>

          <CustomButton
            title="Submit Assessment"
            onPress={handleSubmit}
            loading={loading}
            disabled={loadingAthletes}
            style={styles.submitButton}
            gradient
            leftIcon="send"
          />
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
  formContainer: {
    padding: 20,
  },
  athleteInfo: {
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.lightGray,
  },
  athleteInfoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 10,
  },
  athleteInfoText: {
    fontSize: 14,
    color: Colors.text,
    marginBottom: 5,
  },
  athleteInfoLabel: {
    fontWeight: '600',
  },
  videoUploadContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  videoUploadButton: {
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: Colors.lightGray,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoUploadText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '600',
    marginTop: 10,
  },
  videoFileName: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 5,
    textAlign: 'center',
  },
  videoUploadHint: {
    fontSize: 12,
    color: Colors.gray,
    textAlign: 'center',
    marginTop: 8,
  },
  submitButton: {
    marginTop: 20,
  },
});

export default AssessmentSubmissionScreen;