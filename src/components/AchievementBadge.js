import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const AchievementBadge = ({
  achievement,
  size = 'medium',
  showDescription = true,
  animated = true,
  onPress,
  style,
}) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      // Entrance animation
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();

      // Continuous glow animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      scaleAnim.setValue(1);
    }
  }, [animated]);

  const getBadgeSize = () => {
    switch (size) {
      case 'small':
        return { width: 60, height: 60, iconSize: 24, fontSize: 10 };
      case 'large':
        return { width: 120, height: 120, iconSize: 48, fontSize: 16 };
      default:
        return { width: 80, height: 80, iconSize: 32, fontSize: 12 };
    }
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common':
        return '#9E9E9E';
      case 'uncommon':
        return '#4CAF50';
      case 'rare':
        return '#2196F3';
      case 'epic':
        return '#9C27B0';
      case 'legendary':
        return '#FF9800';
      default:
        return achievement.color || '#007AFF';
    }
  };

  const getGradientColors = (rarity) => {
    switch (rarity) {
      case 'common':
        return ['#E0E0E0', '#BDBDBD'];
      case 'uncommon':
        return ['#C8E6C9', '#A5D6A7'];
      case 'rare':
        return ['#BBDEFB', '#90CAF9'];
      case 'epic':
        return ['#E1BEE7', '#CE93D8'];
      case 'legendary':
        return ['#FFE0B2', '#FFCC02'];
      default:
        return [achievement.color || '#007AFF', '#0056CC'];
    }
  };

  const badgeSize = getBadgeSize();
  const rarityColor = getRarityColor(achievement.rarity || 'common');
  const gradientColors = getGradientColors(achievement.rarity || 'common');

  const BadgeContent = () => (
    <Animated.View
      style={[
        styles.badge,
        {
          width: badgeSize.width,
          height: badgeSize.height,
          transform: [{ scale: scaleAnim }],
        },
        style,
      ]}
    >
      <LinearGradient
        colors={gradientColors}
        style={[
          styles.badgeGradient,
          {
            width: badgeSize.width,
            height: badgeSize.height,
            borderRadius: badgeSize.width / 2,
          },
        ]}
      >
        <View style={styles.badgeContent}>
          <Icon
            name={achievement.icon || 'emoji-events'}
            size={badgeSize.iconSize}
            color={rarityColor}
          />
          {achievement.level && (
            <Text style={[styles.levelText, { fontSize: badgeSize.fontSize - 2 }]}>
              {achievement.level}
            </Text>
          )}
        </View>
      </LinearGradient>

      {/* Glow effect */}
      <Animated.View
        style={[
          styles.glowEffect,
          {
            width: badgeSize.width + 20,
            height: badgeSize.height + 20,
            borderRadius: (badgeSize.width + 20) / 2,
            opacity: glowAnim,
          },
        ]}
      />
    </Animated.View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} style={styles.container}>
        <BadgeContent />
        {showDescription && (
          <View style={styles.descriptionContainer}>
            <Text style={[styles.title, { fontSize: badgeSize.fontSize }]}>
              {achievement.title}
            </Text>
            <Text style={[styles.description, { fontSize: badgeSize.fontSize - 2 }]}>
              {achievement.description}
            </Text>
            {achievement.earnedDate && (
              <Text style={[styles.date, { fontSize: badgeSize.fontSize - 4 }]}>
                {new Date(achievement.earnedDate).toLocaleDateString()}
              </Text>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <BadgeContent />
      {showDescription && (
        <View style={styles.descriptionContainer}>
          <Text style={[styles.title, { fontSize: badgeSize.fontSize }]}>
            {achievement.title}
          </Text>
          <Text style={[styles.description, { fontSize: badgeSize.fontSize - 2 }]}>
            {achievement.description}
          </Text>
          {achievement.earnedDate && (
            <Text style={[styles.date, { fontSize: badgeSize.fontSize - 4 }]}>
              {new Date(achievement.earnedDate).toLocaleDateString()}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

// Achievement Collection Component
export const AchievementCollection = ({
  achievements = [],
  onAchievementPress,
  showUnearned = false,
  maxDisplay = 6,
  style,
}) => {
  const earnedAchievements = achievements.filter(a => a.earnedDate);
  const displayAchievements = showUnearned 
    ? achievements.slice(0, maxDisplay)
    : earnedAchievements.slice(0, maxDisplay);

  return (
    <View style={[styles.collectionContainer, style]}>
      <Text style={styles.collectionTitle}>
        Achievements ({earnedAchievements.length}/{achievements.length})
      </Text>
      <View style={styles.achievementsGrid}>
        {displayAchievements.map((achievement, index) => (
          <AchievementBadge
            key={achievement.id || index}
            achievement={achievement}
            size="small"
            showDescription={false}
            onPress={() => onAchievementPress && onAchievementPress(achievement)}
          />
        ))}
        {displayAchievements.length < maxDisplay && showUnearned && (
          <View style={styles.lockedBadge}>
            <Icon name="lock" size={24} color="#CCCCCC" />
          </View>
        )}
      </View>
    </View>
  );
};

// Progress Ring Component
export const ProgressRing = ({
  progress = 0,
  size = 100,
  strokeWidth = 8,
  color = '#007AFF',
  backgroundColor = '#E0E0E0',
  showPercentage = true,
  animated = true,
  style,
}) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      Animated.timing(progressAnim, {
        toValue: progress,
        duration: 1000,
        useNativeDriver: false,
      }).start();
    } else {
      progressAnim.setValue(progress);
    }
  }, [progress, animated]);

  return (
    <View style={[styles.progressRingContainer, { width: size, height: size }, style]}>
      <View style={[styles.progressRingBackground, {
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: strokeWidth,
        borderColor: backgroundColor,
      }]}>
        <Animated.View style={[styles.progressRingFill, {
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
      
      {showPercentage && (
        <View style={styles.progressTextContainer}>
          <Animated.Text style={styles.progressText}>
            {progressAnim.__getValue().toFixed(0)}%
          </Animated.Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  badge: {
    position: 'relative',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  badgeGradient: {
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  badgeContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelText: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
    fontWeight: 'bold',
    color: '#333',
    fontSize: 8,
  },
  glowEffect: {
    position: 'absolute',
    top: -10,
    left: -10,
    backgroundColor: 'rgba(255, 215, 0, 0.3)',
    zIndex: -1,
  },
  descriptionContainer: {
    marginTop: 8,
    alignItems: 'center',
    maxWidth: 120,
  },
  title: {
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 2,
  },
  description: {
    color: '#666',
    textAlign: 'center',
    lineHeight: 14,
  },
  date: {
    color: '#999',
    textAlign: 'center',
    marginTop: 2,
  },
  collectionContainer: {
    marginVertical: 10,
  },
  collectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  lockedBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
  },
  progressRingContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRingBackground: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRingFill: {
    position: 'absolute',
  },
  progressTextContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default AchievementBadge;
