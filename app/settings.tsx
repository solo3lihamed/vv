import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { MaterialIcons } from '@expo/vector-icons';

const SettingsScreen = () => {
  const { state, toggleTheme, toggleNotification } = useAppContext();

  return (
    <View style={[
      styles.container, 
      { backgroundColor: state.theme === 'dark' ? '#121212' : '#F5F5F5' }
    ]}>
      <Text style={[
        styles.header, 
        { color: state.theme === 'dark' ? '#FFFFFF' : '#000000' }
      ]}>
        Settings
      </Text>
      
      <View style={styles.settingItem}>
        <View style={styles.settingContent}>
          <MaterialIcons 
            name="invert-colors" 
            size={24} 
            color={state.theme === 'dark' ? '#FFFFFF' : '#000000'} 
          />
          <Text style={[
            styles.settingText, 
            { color: state.theme === 'dark' ? '#FFFFFF' : '#000000' }
          ]}>
            Dark Mode
          </Text>
        </View>
        <Switch
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={state.theme === 'dark' ? "#f4f3f4" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleTheme}
          value={state.theme === 'dark'}
        />
      </View>
      
      <View style={styles.settingItem}>
        <View style={styles.settingContent}>
          <MaterialIcons 
            name="notifications" 
            size={24} 
            color={state.theme === 'dark' ? '#FFFFFF' : '#000000'} 
          />
          <Text style={[
            styles.settingText, 
            { color: state.theme === 'dark' ? '#FFFFFF' : '#000000' }
          ]}>
            Daily Reminders
          </Text>
        </View>
        <Switch
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={state.notificationEnabled ? "#f4f3f4" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleNotification}
          value={state.notificationEnabled}
        />
      </View>
      
      <View style={styles.infoSection}>
        <Text style={[
          styles.infoTitle, 
          { color: state.theme === 'dark' ? '#FFFFFF' : '#000000' }
        ]}>
          About
        </Text>
        <Text style={[
          styles.infoText, 
          { color: state.theme === 'dark' ? '#AAAAAA' : '#666666' }
        ]}>
          Motivational Quotes for Gym
        </Text>
        <Text style={[
          styles.infoText, 
          { color: state.theme === 'dark' ? '#AAAAAA' : '#666666' }
        ]}>
          Version 1.0.0
        </Text>
        <Text style={[
          styles.infoText, 
          { color: state.theme === 'dark' ? '#AAAAAA' : '#666666' }
        ]}>
          Stay motivated on your fitness journey with daily gym quotes
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#33333333',
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    fontSize: 18,
    marginLeft: 15,
  },
  infoSection: {
    marginTop: 40,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#33333333',
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  infoText: {
    fontSize: 16,
    marginBottom: 8,
  },
});

export default SettingsScreen;