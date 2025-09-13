import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Vibration,
} from 'react-native';

const Timer = ({ 
  duration, 
  onTimeUp, 
  onTick, 
  autoStart = false,
  showMilliseconds = false,
  size = 'large',
  color = '#F44336',
  backgroundColor = 'rgba(244, 67, 54, 0.1)',
}) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isPaused, setIsPaused] = useState(false);
  
  const timerRef = useRef(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const warningThreshold = 10; // seconds

  useEffect(() => {
    if (autoStart) {
      startTimer();
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isRunning && !isPaused) {
      startTimer();
    } else {
      stopTimer();
    }
  }, [isRunning, isPaused]);

  useEffect(() => {
    if (timeLeft <= warningThreshold && timeLeft > 0) {
      startPulseAnimation();
      Vibration.vibrate(100);
    }
  }, [timeLeft]);

  useEffect(() => {
    if (timeLeft <= 0 && isRunning) {
      handleTimeUp();
    }
  }, [timeLeft, isRunning]);

  const startTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const handleTimeUp = () => {
    setIsRunning(false);
    stopTimer();
    Vibration.vibrate([200, 100, 200]);
    if (onTimeUp) {
      onTimeUp();
    }
  };

  const start = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  const pause = () => {
    setIsPaused(true);
  };

  const resume = () => {
    setIsPaused(false);
  };

  const stop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(duration);
  };

  const reset = () => {
    stop();
    setTimeLeft(duration);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const ms = 0; // For future millisecond support
    
    if (showMilliseconds) {
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerStyle = () => {
    const baseStyle = [styles.timer];
    
    if (size === 'small') {
      baseStyle.push(styles.timerSmall);
    } else if (size === 'medium') {
      baseStyle.push(styles.timerMedium);
    } else {
      baseStyle.push(styles.timerLarge);
    }
    
    if (timeLeft <= warningThreshold && timeLeft > 0) {
      baseStyle.push(styles.timerWarning);
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = [styles.timerText];
    
    if (size === 'small') {
      baseStyle.push(styles.timerTextSmall);
    } else if (size === 'medium') {
      baseStyle.push(styles.timerTextMedium);
    } else {
      baseStyle.push(styles.timerTextLarge);
    }
    
    if (timeLeft <= warningThreshold && timeLeft > 0) {
      baseStyle.push(styles.timerTextWarning);
    }
    
    return baseStyle;
  };

  return (
    <Animated.View 
      style={[
        getTimerStyle(),
        { 
          backgroundColor,
          transform: [{ scale: timeLeft <= warningThreshold ? pulseAnim : 1 }]
        }
      ]}
    >
      <Text style={[getTextStyle(), { color }]}>
        {formatTime(timeLeft)}
      </Text>
      {isPaused && (
        <Text style={styles.pausedText}>PAUSED</Text>
      )}
    </Animated.View>
  );
};

// Export timer controls for external use
export const useTimerControls = () => {
  const [timerRef, setTimerRef] = useState(null);

  const startTimer = () => {
    if (timerRef) {
      timerRef.start();
    }
  };

  const pauseTimer = () => {
    if (timerRef) {
      timerRef.pause();
    }
  };

  const resumeTimer = () => {
    if (timerRef) {
      timerRef.resume();
    }
  };

  const stopTimer = () => {
    if (timerRef) {
      timerRef.stop();
    }
  };

  const resetTimer = () => {
    if (timerRef) {
      timerRef.reset();
    }
  };

  return {
    setTimerRef,
    startTimer,
    pauseTimer,
    resumeTimer,
    stopTimer,
    resetTimer,
  };
};

const styles = StyleSheet.create({
  timer: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  timerSmall: {
    padding: 10,
    minWidth: 80,
  },
  timerMedium: {
    padding: 15,
    minWidth: 120,
  },
  timerLarge: {
    padding: 20,
    minWidth: 160,
  },
  timerWarning: {
    borderWidth: 2,
    borderColor: '#F44336',
  },
  timerText: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  timerTextSmall: {
    fontSize: 18,
  },
  timerTextMedium: {
    fontSize: 24,
  },
  timerTextLarge: {
    fontSize: 36,
  },
  timerTextWarning: {
    color: '#F44336',
  },
  pausedText: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
    fontWeight: '600',
  },
});

export default Timer;
