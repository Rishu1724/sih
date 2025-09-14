import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

const Badge = ({ 
  icon, 
  title, 
  description, 
  color = Colors.primary,
  size = 'medium',
  earned = false,
  dateEarned = null,
  style,
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          container: { width: 80, height: 100 },
          iconContainer: { width: 50, height: 50 },
          iconSize: 24,
          titleSize: 12,
          descriptionSize: 10,
        };
      case 'large':
        return {
          container: { width: 140, height: 160 },
          iconContainer: { width: 80, height: 80 },
          iconSize: 40,
          titleSize: 16,
          descriptionSize: 12,
        };
      default: // medium
        return {
          container: { width: 100, height: 120 },
          iconContainer: { width: 60, height: 60 },
          iconSize: 30,
          titleSize: 14,
          descriptionSize: 11,
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <View style={[styles.container, sizeStyles.container, style]}>
      <View 
        style={[
          styles.iconContainer, 
          sizeStyles.iconContainer,
          { backgroundColor: earned ? color : Colors.gray },
          !earned && styles.lockedIconContainer
        ]}
      >
        <MaterialCommunityIcons
          name={earned ? icon : 'lock'}
          size={sizeStyles.iconSize}
          color={Colors.white}
        />
      </View>
      
      <Text 
        style={[
          styles.title, 
          { fontSize: sizeStyles.titleSize },
          !earned && styles.lockedText
        ]}
        numberOfLines={2}
      >
        {title}
      </Text>
      
      {description && (
        <Text 
          style={[
            styles.description, 
            { fontSize: sizeStyles.descriptionSize },
            !earned && styles.lockedText
          ]}
          numberOfLines={2}
        >
          {description}
        </Text>
      )}
      
      {earned && dateEarned && (
        <Text style={styles.dateEarned}>
          {new Date(dateEarned).toLocaleDateString()}
        </Text>
      )}
      
      {earned && (
        <View style={styles.earnedIndicator}>
          <MaterialCommunityIcons
            name="check-circle"
            size={16}
            color={Colors.success}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    margin: 4,
  },
  iconContainer: {
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  lockedIconContainer: {
    opacity: 0.5,
  },
  title: {
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  description: {
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 4,
  },
  lockedText: {
    color: Colors.gray,
    opacity: 0.6,
  },
  dateEarned: {
    fontSize: 10,
    color: Colors.success,
    fontWeight: '500',
    textAlign: 'center',
  },
  earnedIndicator: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: Colors.white,
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Badge;
