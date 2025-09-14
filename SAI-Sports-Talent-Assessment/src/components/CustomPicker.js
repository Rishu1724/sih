import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

const CustomPicker = ({ 
  label, 
  value, 
  onValueChange, 
  items = [], 
  placeholder, 
  error, 
  loading = false,
  style 
}) => {
  const selectedItem = items.find(item => item.value === value);

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <TouchableOpacity
        style={[
          styles.picker,
          error && styles.pickerError,
          loading && styles.pickerLoading
        ]}
        onPress={() => {
          if (!loading) {
            // For now, we'll just cycle through the options
            // In a real app, you'd show a modal or dropdown
            const currentIndex = items.findIndex(item => item.value === value);
            const nextIndex = (currentIndex + 1) % items.length;
            onValueChange(items[nextIndex]?.value || '');
          }
        }}
        disabled={loading}
      >
        <Text style={[
          styles.pickerText,
          !value && styles.placeholderText
        ]}>
          {loading ? 'Loading...' : (selectedItem?.label || placeholder || 'Select an option')}
        </Text>
        <MaterialCommunityIcons 
          name="chevron-down" 
          size={20} 
          color={Colors.gray} 
        />
      </TouchableOpacity>

      {error && <Text style={styles.errorText}>{error}</Text>}
      
      {/* Show options when picker is active (simplified implementation) */}
      {value && items.length > 0 && (
        <View style={styles.optionsHint}>
          <Text style={styles.optionsHintText}>
            Tap to cycle through options ({items.length} available)
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 50,
  },
  pickerError: {
    borderColor: Colors.error,
  },
  pickerLoading: {
    opacity: 0.6,
  },
  pickerText: {
    fontSize: 16,
    color: Colors.text,
    flex: 1,
  },
  placeholderText: {
    color: Colors.gray,
  },
  errorText: {
    fontSize: 12,
    color: Colors.error,
    marginTop: 4,
    marginLeft: 4,
  },
  optionsHint: {
    marginTop: 4,
  },
  optionsHintText: {
    fontSize: 12,
    color: Colors.gray,
    fontStyle: 'italic',
  },
});

export default CustomPicker;