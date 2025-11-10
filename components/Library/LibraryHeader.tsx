import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '@/constants/colors';

const LibraryHeader = () => {
  return (
    <View style={styles.header}>
      {/* Top bar with icon and profile */}
      <View style={styles.topBar}>
        <View style={styles.leftSection}>
          <Ionicons name="medical" size={28} color={colors.primary} />
          <Text style={styles.appTitle}>HealthCast</Text>
        </View>
        <TouchableOpacity style={styles.profileContainer}>
          <View style={styles.profileIcon}>
            <Ionicons name="person" size={20} color={colors.primary} />
          </View>
        </TouchableOpacity>
      </View>
      
      {/* Library title and subtitle */}
      <Text style={styles.title}>Library</Text>
      <Text style={styles.subtitle}>Doctor's approved audio episodes</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginLeft: 12,
  },
  profileContainer: {
    padding: 4,
  },
  profileIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
});

export default LibraryHeader;