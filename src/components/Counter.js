import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Vibration,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Counter = ({
  initialValue = 0,
  minValue = 0,
  maxValue = 999,
  step = 1,
  onValueChange,
  size = 'large',
  color = '#007AFF',
  backgroundColor = 'rgba(0, 122, 255, 0.1)',
  showControls = true,
  autoIncrement = false,
  autoIncrementInterval = 1000,
  vibrationEnabled = true,
}) => {
  const [count, setCount] = useState(initialValue);
  const [isAutoIncrementing, setIsAutoIncrementing] = useState(false);
  
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const autoIncrementRef = useRef(null);

  useEffect(() => {
    if (autoIncrement) {
      startAutoIncrement();
    }
    return () => {
      if (autoIncrementRef.current) {
        clearInterval(autoIncrementRef.current);
      }
    };
  }, [autoIncrement]);

  useEffect(() => {
    if (onValueChange) {
      onValueChange(count);
    }
  }, [count]);

  const startAutoIncrement = () => {
    setIsAutoIncrementing(true);
    autoIncrementRef.current = setInterval(() => {
      setCount(prev => {
        if (prev >= maxValue) {
          stopAutoIncrement();
          return prev;
        }
        return prev + step;
      });
    }, autoIncrementInterval);
  };

  const stopAutoIncrement = () => {
    setIsAutoIncrementing(false);
    if (autoIncrementRef.current) {
      clearInterval(autoIncrementRef.current);
      autoIncrementRef.current = null;
    }
  };

  const increment = () => {
    if (count < maxValue) {
      setCount(prev => prev + step);
      if (vibrationEnabled) {
        Vibration.vibrate(50);
      }
      animatePulse();
    }
  };

  const decrement = () => {
    if (count > minValue) {
      setCount(prev => prev - step);
      if (vibrationEnabled) {
        Vibration.vibrate(50);
      }
      animatePulse();
    }
  };

  const reset = () => {
    setCount(initialValue);
    if (vibrationEnabled) {
      Vibration.vibrate(100);
    }
    animatePulse();
  };

  const animatePulse = () => {
    Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 1.1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const getCounterStyle = () => {
    const baseStyle = [styles.counter];
    
    if (size === 'small') {
      baseStyle.push(styles.counterSmall);
    } else if (size === 'medium') {
      baseStyle.push(styles.counterMedium);
    } else {
      baseStyle.push(styles.counterLarge);
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = [styles.counterText];
    
    if (size === 'small') {
      baseStyle.push(styles.counterTextSmall);
    } else if (size === 'medium') {
      baseStyle.push(styles.counterTextMedium);
    } else {
      baseStyle.push(styles.counterTextLarge);
    }
    
    return baseStyle;
  };

  const getButtonStyle = () => {
    const baseStyle = [styles.controlButton];
    
    if (size === 'small') {
      baseStyle.push(styles.controlButtonSmall);
    } else if (size === 'medium') {
      baseStyle.push(styles.controlButtonMedium);
    } else {
      baseStyle.push(styles.controlButtonLarge);
    }
    
    return baseStyle;
  };

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          getCounterStyle(),
          { 
            backgroundColor,
            transform: [{ scale: pulseAnim }]
          }
        ]}
      >
        <Text style={[getTextStyle(), { color }]}>
          {count.toString().padStart(3, '0')}
        </Text>
        {isAutoIncrementing && (
          <Text style={styles.autoText}>AUTO</Text>
        )}
      </Animated.View>

      {showControls && (
        <View style={styles.controlsContainer}>
          <TouchableOpacity
            style={[
              getButtonStyle(),
              { backgroundColor: color },
              count <= minValue && styles.disabledButton
            ]}
            onPress={decrement}
            disabled={count <= minValue}
          >
            <Icon name="remove" size={size === 'small' ? 16 : size === 'medium' ? 20 : 24} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              getButtonStyle(),
              { backgroundColor: '#666' }
            ]}
            onPress={reset}
          >
            <Icon name="refresh" size={size === 'small' ? 16 : size === 'medium' ? 20 : 24} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              getButtonStyle(),
              { backgroundColor: color },
              count >= maxValue && styles.disabledButton
            ]}
            onPress={increment}
            disabled={count >= maxValue}
          >
            <Icon name="add" size={size === 'small' ? 16 : size === 'medium' ? 20 : 24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      )}

      {autoIncrement && (
        <View style={styles.autoControls}>
          <TouchableOpacity
            style={[
              styles.autoButton,
              { backgroundColor: isAutoIncrementing ? '#F44336' : '#4CAF50' }
            ]}
            onPress={isAutoIncrementing ? stopAutoIncrement : startAutoIncrement}
          >
            <Icon 
              name={isAutoIncrementing ? 'stop' : 'play-arrow'} 
              size={16} 
              color="#FFFFFF" 
            />
            <Text style={styles.autoButtonText}>
              {isAutoIncrementing ? 'Stop' : 'Start'} Auto
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  counter: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    marginBottom: 15,
  },
  counterSmall: {
    padding: 10,
    minWidth: 80,
  },
  counterMedium: {
    padding: 15,
    minWidth: 120,
  },
  counterLarge: {
    padding: 20,
    minWidth: 160,
  },
  counterText: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  counterTextSmall: {
    fontSize: 18,
  },
  counterTextMedium: {
    fontSize: 24,
  },
  counterTextLarge: {
    fontSize: 36,
  },
  autoText: {
    fontSize: 10,
    color: '#666',
    marginTop: 5,
    fontWeight: '600',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButton: {
    borderRadius: 20,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  controlButtonSmall: {
    width: 32,
    height: 32,
  },
  controlButtonMedium: {
    width: 40,
    height: 40,
  },
  controlButtonLarge: {
    width: 48,
    height: 48,
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  autoControls: {
    marginTop: 10,
  },
  autoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  autoButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 5,
  },
});

export default Counter;
