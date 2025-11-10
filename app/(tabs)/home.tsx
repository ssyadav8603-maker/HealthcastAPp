import React from "react";
import { View, ScrollView, Text, TouchableOpacity, StyleSheet } from "react-native";
import AppHeader from "../../components/AppHeader";
import SearchBar from "../../components/SearchBar";
import PlaylistItem from "../../components/PlaylistItem";
import CategoryCard from "../../components/CategoryCard";
import colors from "../../constants/colors";

export default function HomeScreen() {
  const playlists = [
    { 
      title: "Chronic Pain", 
      episodes: "8 episodes", 
      color: colors.playlist1, 
      icon: "fitness",
      iconColor: '#FF9F1C'
    },
    { 
      title: "Mindfulness for Sleep", 
      episodes: "8 episodes", 
      color: colors.playlist2, 
      icon: "moon",
      iconColor: '#9B59B6'
    },
    { 
      title: "Health Heart Basics", 
      episodes: "12 episodes", 
      color: colors.playlist3, 
      icon: "heart",
      iconColor: '#2ECC71'
    },
  ];

  const categories = [
    { 
      title: "Body", 
      color: colors.bodyColor, 
      icon: "heart", 
      iconColor: colors.bodyIcon 
    },
    { 
      title: "Symptoms", 
      color: colors.symptomsColor, 
      icon: "alert-circle", 
      iconColor: colors.symptomsIcon 
    },
    { 
      title: "Treatment", 
      color: colors.treatmentColor, 
      icon: "medical", 
      iconColor: colors.treatmentIcon 
    },
  ];

  const quickAccess = [
    { title: "Astra", color: '#FF6B6B' },
    { title: "Chest pain", color: '#4CD964' },
    { title: "Heart diseases", color: '#007AFF' },
  ];

  return (
    <View style={styles.container}>
      <AppHeader />
      
      {/* White Content Area */}
      <View style={styles.contentContainer}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <SearchBar placeholder="Search for symptom or condition..." />
          </View>

          {/* Quick Access - Rectangles with stroke and colored dots */}
          <View style={styles.section}>
            <View style={styles.quickAccessContainer}>
              {quickAccess.map((item, index) => (
                <TouchableOpacity key={index} style={styles.quickAccessItem}>
                  <View style={[styles.dot, { backgroundColor: item.color }]} />
                  <Text style={styles.quickAccessText}>{item.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Browse by category */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Browse by category</Text>
            <View style={styles.categoriesContainer}>
              {categories.map((category, index) => (
                <CategoryCard
                  key={index}
                  title={category.title}
                  color={category.color}
                  icon={category.icon}
                  iconColor={category.iconColor}
                />
              ))}
            </View>
          </View>

          {/* Doctor-curated playlists - Vertical list */}
          <View style={styles.section}>
            <View style={styles.playlistHeader}>
              <Text style={styles.sectionTitle}>Doctor-curated playlists</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>See all</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.playlistsContainer}>
              {playlists.map((playlist, index) => (
                <PlaylistItem
                  key={index}
                  title={playlist.title}
                  episodes={playlist.episodes}
                  color={playlist.color}
                  icon={playlist.icon}
                  iconColor={playlist.iconColor}
                />
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: colors.card,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -20,
  },
  scrollView: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  quickAccessContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAccessItem: {
    flex: 1,
    height: 40,
    marginHorizontal: 4,
    borderRadius: 20, // 50% border radius
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  quickAccessText: {
    fontSize: 12, // Smaller font size
    color: colors.text,
    fontWeight: '500',
  },
  categoriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  playlistHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  playlistsContainer: {
    // Vertical layout by default
  },
});