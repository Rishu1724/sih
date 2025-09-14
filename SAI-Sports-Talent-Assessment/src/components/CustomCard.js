import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

const CustomCard = ({
  children,
  style,
  onPress,
  title,
  subtitle,
  icon,
  iconColor,
  rightElement,
  elevation = 2,
  padding = 16,
  ...props
}) => {
  const CardContent = () => (
    <View style={[styles.card, { padding }, style]} {...props}>
      {(title || subtitle || icon) && (
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            {icon && (
              <MaterialCommunityIcons
                name={icon}
                size={24}
                color={iconColor || Colors.primary}
                style={styles.icon}
              />
            )}
            <View style={styles.textContainer}>
              {title && <Text style={styles.title}>{title}</Text>}
              {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>
          </View>
          {rightElement && (
            <View style={styles.rightElement}>{rightElement}</View>
          )}
        </View>
      )}
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} style={styles.touchable}>
        <CardContent />
      </TouchableOpacity>
    );
  }

  return <CardContent />;
};

const styles = StyleSheet.create({
  touchable: {
    marginBottom: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  rightElement: {
    marginLeft: 12,
  },
});

export default CustomCard;