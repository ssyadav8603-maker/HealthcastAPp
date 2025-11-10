import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '@/constants/colors';

const AppHeader = () => {
  return (
    <View style={styles.header}>
      {/* Top bar with icon and title */}
      <View style={styles.topBar}>
        <Ionicons name="medical" size={28} color={colors.primary} />
        <Text style={styles.title}>HealthCast</Text>
      </View>
      
      {/* Main heading */}
      <Text style={styles.mainHeading}>
        Understand medical conditions
      </Text>
      
      {/* Sub heading */}
      <Text style={styles.subHeading}>
        with doctor-approved audio
      </Text>
      
      {/* Browse Library Button */}
      <TouchableOpacity style={styles.browseButton}>
        <Text style={styles.browseButtonText}>Browse Library</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginLeft: 12,
  },
  mainHeading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
    lineHeight: 34,
  },
  subHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 24,
    lineHeight: 24,
  },
  browseButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  browseButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AppHeader;