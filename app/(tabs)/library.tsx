import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import LibraryHeader from '@/components/Library/LibraryHeader';
import SearchBar from '../components/Library/SearchBar';
import CategorySection from '@/components/Library/CategorySection';
import BodySystemsSection from '@/HealthcastAPp/components/Library/BodySystems';
import MedicalConditionsSection from '@/components/Library/MedicalConditionsSection';
import DiagnosticsSection from '@/components/Library/DiagnosticsSection';
import colors from '@/constants/colors';

export default function LibraryScreen() {
  return (
    <View style={styles.container}>
      <LibraryHeader />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.searchContainer}>
          <SearchBar placeholder="Search for symptom or condition..." />
        </View>
        
        <CategorySection />
        <BodySystemsSection />
        <MedicalConditionsSection />
        <DiagnosticsSection />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background, // Full sky blue background
  },
  scrollView: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
});