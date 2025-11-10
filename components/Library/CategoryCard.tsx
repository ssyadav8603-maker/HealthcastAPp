import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '@/constants/colors';

interface CategoryCardProps {
  title: string;
  icon: string;
  color: string;
  iconColor: string;
  onPress?: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, icon, color, iconColor, onPress }) => {
  return (
    <TouchableOpacity style={[styles.container, { backgroundColor: color }]} onPress={onPress}>
      <Ionicons name={icon as any} size={24} color={iconColor} style={styles.icon} />
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 100,
    height: 100,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  icon: {
    marginBottom: 8,
  },
  title: {
    color: colors.text,
    fontSize: 12, // Smaller font size
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default CategoryCard;