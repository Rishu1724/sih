import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
  Animated,
  Vibration,
} from 'react-native';
import { RNCamera } from 'react-native-camera';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { testAPI, uploadAPI } from '../../services/api';

const { width, height } = Dimensions.get('window');

const VideoRecordingScreen = ({ route, navigation }) => {
  const { testType } = route.params;
  const cameraRef = useRef(null);
  
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [testTime, setTestTime] = useState(testType.duration || 0);
  const [count, setCount] = useState(0);
  const [testPhase, setTestPhase] = useState('preparation'); // preparation, recording, completed
  const [videoUri, setVideoUri] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  
  const timerRef = useRef(null);
  const countRef = useRef(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (testType.timerRequired && testPhase === 'recording') {
      startTimer();
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (countRef.current) clearInterval(countRef.current);
    };
  }, [testPhase]);

  useEffect(() => {
    if (testPhase === 'recording') {
      startPulseAnimation();
    }
  }, [testPhase]);

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const startTimer = () => {
    if (testType.timerRequired) {
      timerRef.current = setInterval(() => {
        setTestTime(prev => {
          if (prev <= 1) {
            stopRecording();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const startRecording = async () => {
    try {
      if (cameraRef.current) {
        const options = {
          quality: RNCamera.Constants.VideoQuality['720p'],
          maxFileSize: 100 * 1024 * 1024, // 100MB
          videoBitrate: 1000000,
        };
        
        const data = await cameraRef.current.recordAsync(options);
        setVideoUri(data.uri);
        setIsRecording(true);
        setTestPhase('recording');
        
        // Start countdown if timer is required
        if (testType.timerRequired) {
          setTestTime(testType.duration);
        }
        
        Vibration.vibrate(100);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to start recording. Please try again.');
      console.error('Recording error:', error);
    }
  };

  const stopRecording = async () => {
    try {
      if (cameraRef.current && isRecording) {
        await cameraRef.current.stopRecording();
        setIsRecording(false);
        setTestPhase('completed');
        
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        
        Vibration.vibrate([100, 100, 100]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to stop recording.');
      console.error('Stop recording error:', error);
    }
  };

  const incrementCount = () => {
    setCount(prev => prev + 1);
    Vibration.vibrate(50);
  };

  const decrementCount = () => {
    setCount(prev => Math.max(0, prev - 1));
  };

  const resetCount = () => {
    setCount(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmitTest = async () => {
    if (!videoUri) {
      Alert.alert('Error', 'No video recorded. Please record your test first.');
      return;
    }

    Alert.alert(
      'Submit Test',
      'Are you ready to submit your test for AI analysis?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Submit', onPress: submitTest }
      ]
    );
  };

  const submitTest = async () => {
    try {
      setIsUploading(true);
      
      const testData = {
        testType: testType.id,
        videoUri,
        metrics: {
          time: testType.timerRequired ? testType.duration - testTime : null,
          count: testType.counterRequired ? count : null,
          recordingTime: recordingTime,
        },
        metadata: {
          timestamp: new Date().toISOString(),
          testDuration: testType.duration,
        }
      };

      const response = await uploadAPI.uploadVideo(testData);
      
      if (response.data.success) {
        Alert.alert(
          'Success!',
          'Your test has been submitted for analysis. Results will be available shortly.',
          [
            {
              text: 'OK',
              onPress: () => navigation.navigate('TestResults', { 
                testId: response.data.testId,
                testType 
              })
            }
          ]
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to submit test. Please try again.');
      console.error('Submit error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const renderCamera = () => (
    <RNCamera
      ref={cameraRef}
      style={styles.camera}
      type={RNCamera.Constants.Type.back}
      flashMode={RNCamera.Constants.FlashMode.off}
      androidCameraPermissionOptions={{
        title: 'Permission to use camera',
        message: 'We need your permission to use your camera',
        buttonPositive: 'Ok',
        buttonNegative: 'Cancel',
      }}
      androidRecordAudioPermissionOptions={{
        title: 'Permission to use audio recording',
        message: 'We need your permission to use your audio',
        buttonPositive: 'Ok',
        buttonNegative: 'Cancel',
      }}
    />
  );

  const renderOverlay = () => (
    <View style={styles.overlay}>
      {/* Test Info Header */}
      <View style={styles.testInfoHeader}>
        <Text style={styles.testName}>{testType.name}</Text>
        <Text style={styles.testPhase}>
          {testPhase === 'preparation' && 'Get Ready'}
          {testPhase === 'recording' && 'Recording...'}
          {testPhase === 'completed' && 'Test Complete'}
        </Text>
      </View>

      {/* Timer Display */}
      {testType.timerRequired && testPhase === 'recording' && (
        <Animated.View 
          style={[
            styles.timerContainer,
            { transform: [{ scale: pulseAnim }] }
          ]}
        >
          <Text style={styles.timerText}>{formatTime(testTime)}</Text>
        </Animated.View>
      )}

      {/* Counter Display */}
      {testType.counterRequired && testPhase === 'recording' && (
        <View style={styles.counterContainer}>
          <Text style={styles.counterLabel}>Count</Text>
          <Text style={styles.counterText}>{count}</Text>
          <View style={styles.counterButtons}>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={decrementCount}
            >
              <Icon name="remove" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={incrementCount}
            >
              <Icon name="add" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Recording Indicator */}
      {isRecording && (
        <View style={styles.recordingIndicator}>
          <View style={styles.recordingDot} />
          <Text style={styles.recordingText}>REC</Text>
        </View>
      )}

      {/* Control Buttons */}
      <View style={styles.controlsContainer}>
        {testPhase === 'preparation' && (
          <TouchableOpacity
            style={styles.startButton}
            onPress={startRecording}
          >
            <LinearGradient
              colors={['#4CAF50', '#45A049']}
              style={styles.startButtonGradient}
            >
              <Icon name="videocam" size={24} color="#FFFFFF" />
              <Text style={styles.startButtonText}>Start Recording</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {testPhase === 'recording' && (
          <TouchableOpacity
            style={styles.stopButton}
            onPress={stopRecording}
          >
            <LinearGradient
              colors={['#F44336', '#D32F2F']}
              style={styles.stopButtonGradient}
            >
              <Icon name="stop" size={24} color="#FFFFFF" />
              <Text style={styles.stopButtonText}>Stop Recording</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {testPhase === 'completed' && (
          <View style={styles.completedActions}>
            <TouchableOpacity
              style={styles.retakeButton}
              onPress={() => {
                setTestPhase('preparation');
                setVideoUri(null);
                setCount(0);
                setTestTime(testType.duration || 0);
              }}
            >
              <Icon name="refresh" size={20} color="#666" />
              <Text style={styles.retakeButtonText}>Retake</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmitTest}
              disabled={isUploading}
            >
              <LinearGradient
                colors={['#007AFF', '#0056CC']}
                style={styles.submitButtonGradient}
              >
                <Icon name="send" size={20} color="#FFFFFF" />
                <Text style={styles.submitButtonText}>
                  {isUploading ? 'Submitting...' : 'Submit Test'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {renderCamera()}
      {renderOverlay()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  testInfoHeader: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 15,
    borderRadius: 10,
  },
  testName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  testPhase: {
    fontSize: 14,
    color: '#E0E0E0',
    textAlign: 'center',
    marginTop: 5,
  },
  timerContainer: {
    position: 'absolute',
    top: 150,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(244, 67, 54, 0.9)',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  counterContainer: {
    position: 'absolute',
    top: 150,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0, 122, 255, 0.9)',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  counterLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 10,
  },
  counterText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  counterButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  counterButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordingIndicator: {
    position: 'absolute',
    top: 120,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(244, 67, 54, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    marginRight: 5,
  },
  recordingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  controlsContainer: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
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
  stopButton: {
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  stopButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  stopButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  completedActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  retakeButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  retakeButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 5,
  },
  submitButton: {
    flex: 2,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  submitButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});

export default VideoRecordingScreen;
