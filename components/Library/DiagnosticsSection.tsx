import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '@/constants/colors';

const DiagnosticsSection = () => {
  const episodes = [
    'Understanding your ECG r...',
    'What an MRI can tell you'
  ];

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={[styles.iconBox, { backgroundColor: colors.treatmentColor }]}>
            <Text style={styles.emoji}>💊</Text>
          </View>
          <Text style={styles.cardTitle}>Diagnostics</Text>
        </View>
        
        <View style={styles.episodeInfo}>
          <Text style={styles.episodeCount}>12 Episodes</Text>
          <Text style={styles.updateDate}>Updated 29 May</Text>
        </View>
        
        {episodes.map((episode, index) => (
          <TouchableOpacity key={index} style={styles.episodeItem}>
            <Text style={styles.episodeText}>{episode}</Text>
          </TouchableOpacity>
        ))}
        
        <TouchableOpacity style={styles.moreButton}>
          <Text style={styles.moreText}>+ 10 more</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: colors.card, // White card
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconBox: {
    width: 40, // Smaller box
    height: 40, // Smaller box
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  emoji: {
    fontSize: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  episodeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  episodeCount: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  updateDate: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  episodeItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  episodeText: {
    fontSize: 14,
    color: colors.text,
  },
  moreButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  moreText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
});

export default DiagnosticsSection;