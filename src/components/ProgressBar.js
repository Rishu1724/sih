import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const ProgressBar = ({
  progress = 0, // 0-100
  height = 8,
  width: barWidth = width - 40,
  showPercentage = true,
  showLabel = true,
  label = 'Progress',
  color = '#007AFF',
  backgroundColor = '#E0E0E0',
  animated = true,
  duration = 1000,
  style,
}) => {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const percentageAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      Animated.parallel([
        Animated.timing(progressAnim, {
          toValue: progress,
          duration: duration,
          useNativeDriver: false,
        }),
        Animated.timing(percentageAnim, {
          toValue: progress,
          duration: duration,
          useNativeDriver: false,
        }),
      ]).start();
    } else {
      progressAnim.setValue(progress);
      percentageAnim.setValue(progress);
    }
  }, [progress, animated, duration]);

  const getProgressColor = () => {
    if (progress >= 90) return '#4CAF50';
    if (progress >= 75) return '#8BC34A';
    if (progress >= 60) return '#FFC107';
    if (progress >= 40) return '#FF9800';
    return '#F44336';
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: [0, barWidth],
    extrapolate: 'clamp',
  });

  const percentage = percentageAnim.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 100],
    extrapolate: 'clamp',
  });

  return (
    <View style={[styles.container, style]}>
      {showLabel && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>{label}</Text>
          {showPercentage && (
            <Animated.Text style={styles.percentage}>
              {percentage.__getValue().toFixed(0)}%
            </Animated.Text>
          )}
        </View>
      )}
      
      <View style={[styles.progressContainer, { width: barWidth, height }]}>
        <View 
          style={[
            styles.progressBackground, 
            { 
              width: barWidth, 
              height, 
              backgroundColor 
            }
          ]} 
        />
        <Animated.View
          style={[
            styles.progressFill,
            {
              width: progressWidth,
              height,
              backgroundColor: getProgressColor(),
            },
          ]}
        />
      </View>
    </View>
  );
};

// Circular Progress Bar Component
export const CircularProgressBar = ({
  progress = 0, // 0-100
  size = 120,
  strokeWidth = 8,
  color = '#007AFF',
  backgroundColor = '#E0E0E0',
  showPercentage = true,
  animated = true,
  duration = 1000,
  children,
  style,
}) => {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const percentageAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      Animated.parallel([
        Animated.timing(progressAnim, {
          toValue: progress,
          duration: duration,
          useNativeDriver: false,
        }),
        Animated.timing(percentageAnim, {
          toValue: progress,
          duration: duration,
          useNativeDriver: false,
        }),
      ]).start();
    } else {
      progressAnim.setValue(progress);
      percentageAnim.setValue(progress);
    }
  }, [progress, animated, duration]);

  return (
    <View style={[styles.circularContainer, { width: size, height: size }, style]}>
      <View style={[styles.circularBackground, { 
        width: size, 
        height: size, 
        borderRadius: size / 2,
        borderWidth: strokeWidth,
        borderColor: backgroundColor 
      }]}>
        <Animated.View style={[styles.circularProgress, {
          width: size - strokeWidth * 2,
          height: size - strokeWidth * 2,
          borderRadius: (size - strokeWidth * 2) / 2,
          backgroundColor: color,
          opacity: progressAnim.interpolate({
            inputRange: [0, 100],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          }),
        }]} />
      </View>
      
      <View style={styles.circularContent}>
        {children || (
          showPercentage && (
            <Animated.Text style={styles.circularPercentage}>
              {percentageAnim.__getValue().toFixed(0)}%
            </Animated.Text>
          )
        )}
      </View>
    </View>
  );
};

// Step Progress Component
export const StepProgress = ({
  steps = [],
  currentStep = 0,
  color = '#007AFF',
  completedColor = '#4CAF50',
  backgroundColor = '#E0E0E0',
  showLabels = true,
  style,
}) => {
  return (
    <View style={[styles.stepContainer, style]}>
      {steps.map((step, index) => (
        <View key={index} style={styles.stepItem}>
          <View style={styles.stepContent}>
            <View
              style={[
                styles.stepCircle,
                {
                  backgroundColor: index <= currentStep ? completedColor : backgroundColor,
                },
              ]}
            >
              <Text style={[
                styles.stepNumber,
                { color: index <= currentStep ? '#FFFFFF' : '#666' }
              ]}>
                {index + 1}
              </Text>
            </View>
            
            {showLabels && (
              <Text style={[
                styles.stepLabel,
                { color: index <= currentStep ? completedColor : '#666' }
              ]}>
                {step}
              </Text>
            )}
          </View>
          
          {index < steps.length - 1 && (
            <View
              style={[
                styles.stepLine,
                {
                  backgroundColor: index < currentStep ? completedColor : backgroundColor,
                },
              ]}
            />
          )}
        </View>
      ))}
    </View>
  );
};

// Multi-segment Progress Bar
export const MultiSegmentProgress = ({
  segments = [],
  totalValue = 100,
  color = '#007AFF',
  style,
}) => {
  const getSegmentWidth = (value) => {
    return (value / totalValue) * 100;
  };

  return (
    <View style={[styles.multiSegmentContainer, style]}>
      {segments.map((segment, index) => (
        <View
          key={index}
          style={[
            styles.segment,
            {
              width: `${getSegmentWidth(segment.value)}%`,
              backgroundColor: segment.color || color,
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  percentage: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  progressContainer: {
    position: 'relative',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    borderRadius: 4,
  },
  progressFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    borderRadius: 4,
  },
  circularContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circularBackground: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circularProgress: {
    position: 'absolute',
  },
  circularContent: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circularPercentage: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepItem: {
    flex: 1,
    alignItems: 'center',
  },
  stepContent: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  stepLine: {
    position: 'absolute',
    top: 15,
    left: '50%',
    right: '-50%',
    height: 2,
    zIndex: -1,
  },
  multiSegmentContainer: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  segment: {
    height: '100%',
  },
});

export default ProgressBar;
