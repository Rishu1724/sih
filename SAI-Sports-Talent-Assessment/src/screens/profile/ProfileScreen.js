import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomCard from '../../components/CustomCard';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { Colors } from '../../constants/colors';
import { useAuth } from '../../contexts/AuthContext';

const ProfileScreen = () => {
  const { user, logout, updateUser } = useAuth();
  const [isEditing, setIsEditing] = React.useState(false);
  const [editData, setEditData] = React.useState({
    name: user?.name || '',
    age: user?.age?.toString() || '',
    phone: user?.phone || '',
  });

  const handleSave = async () => {
    try {
      await updateUser({
        name: editData.name,
        age: parseInt(editData.age),
        phone: editData.phone,
      });
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive', 
          onPress: async () => {
            try {
              await logout();
              // Navigation will be handled by AuthContext state change
            } catch (error) {
              console.error('Logout error:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          }
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <CustomCard style={styles.profileCard}>
          <View style={styles.avatarSection}>
            <View style={styles.avatar}>
              <MaterialCommunityIcons
                name="account"
                size={60}
                color={Colors.white}
              />
            </View>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
            <Text style={styles.joinDate}>
              Member since {new Date(user?.joinDate).toLocaleDateString()}
            </Text>
          </View>
        </CustomCard>

        {/* Profile Information */}
        <CustomCard style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Profile Information</Text>
            <CustomButton
              title={isEditing ? 'Cancel' : 'Edit'}
              onPress={() => {
                if (isEditing) {
                  setEditData({
                    name: user?.name || '',
                    age: user?.age?.toString() || '',
                    phone: user?.phone || '',
                  });
                }
                setIsEditing(!isEditing);
              }}
              variant="outline"
              style={styles.editButton}
            />
          </View>

          {isEditing ? (
            <View style={styles.editForm}>
              <CustomInput
                label="Full Name"
                value={editData.name}
                onChangeText={(value) => setEditData(prev => ({ ...prev, name: value }))}
                placeholder="Enter your name"
                leftIcon="account-outline"
              />
              <CustomInput
                label="Age"
                value={editData.age}
                onChangeText={(value) => setEditData(prev => ({ ...prev, age: value }))}
                placeholder="Enter your age"
                keyboardType="numeric"
                leftIcon="cake-variant"
              />
              <CustomInput
                label="Phone"
                value={editData.phone}
                onChangeText={(value) => setEditData(prev => ({ ...prev, phone: value }))}
                placeholder="Enter your phone"
                keyboardType="phone-pad"
                leftIcon="phone-outline"
              />
              <CustomButton
                title="Save Changes"
                onPress={handleSave}
                style={styles.saveButton}
                gradient
              />
            </View>
          ) : (
            <View style={styles.infoList}>
              <View style={styles.infoItem}>
                <MaterialCommunityIcons name="account-outline" size={20} color={Colors.gray} />
                <Text style={styles.infoLabel}>Name</Text>
                <Text style={styles.infoValue}>{user?.name || 'Not set'}</Text>
              </View>
              <View style={styles.infoItem}>
                <MaterialCommunityIcons name="cake-variant" size={20} color={Colors.gray} />
                <Text style={styles.infoLabel}>Age</Text>
                <Text style={styles.infoValue}>{user?.age || 'Not set'}</Text>
              </View>
              <View style={styles.infoItem}>
                <MaterialCommunityIcons name="phone-outline" size={20} color={Colors.gray} />
                <Text style={styles.infoLabel}>Phone</Text>
                <Text style={styles.infoValue}>{user?.phone || 'Not set'}</Text>
              </View>
              <View style={styles.infoItem}>
                <MaterialCommunityIcons name="email-outline" size={20} color={Colors.gray} />
                <Text style={styles.infoLabel}>Email</Text>
                <Text style={styles.infoValue}>{user?.email}</Text>
              </View>
            </View>
          )}
        </CustomCard>

        {/* App Settings */}
        <CustomCard style={styles.settingsCard}>
          <Text style={styles.cardTitle}>App Settings</Text>
          
          <CustomButton
            title="Privacy Policy"
            onPress={() => Alert.alert('Info', 'Privacy policy feature coming soon')}
            variant="outline"
            style={styles.settingButton}
          />
          
          <CustomButton
            title="Terms of Service"
            onPress={() => Alert.alert('Info', 'Terms of service feature coming soon')}
            variant="outline"
            style={styles.settingButton}
          />
          
          <CustomButton
            title="Help & Support"
            onPress={() => Alert.alert('Info', 'Help & support feature coming soon')}
            variant="outline"
            style={styles.settingButton}
          />
        </CustomCard>

        {/* Logout */}
        <CustomCard style={styles.logoutCard}>
          <CustomButton
            title="Logout"
            onPress={handleLogout}
            variant="danger"
            style={styles.logoutButton}
          />
        </CustomCard>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarSection: {
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 5,
  },
  joinDate: {
    fontSize: 14,
    color: Colors.gray,
  },
  infoCard: {
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  editButton: {
    paddingHorizontal: 20,
  },
  editForm: {
    marginTop: 10,
  },
  saveButton: {
    marginTop: 10,
  },
  infoList: {
    marginTop: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
  },
  infoLabel: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginLeft: 12,
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '500',
  },
  settingsCard: {
    marginBottom: 20,
  },
  settingButton: {
    marginBottom: 10,
  },
  logoutCard: {
    marginBottom: 20,
    alignItems: 'center',
  },
  logoutButton: {
    width: '100%',
  },
});

export default ProfileScreen;