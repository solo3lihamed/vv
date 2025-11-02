import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { Quote } from '../utils/quotes';
import { MaterialIcons } from '@expo/vector-icons';
import { Share } from 'react-native';

const FavoritesScreen = () => {
  const { state, removeFavorite } = useAppContext();

  const handleRemoveFavorite = (id: number) => {
    removeFavorite(id);
  };

  const handleShare = async (quote: Quote) => {
    try {
      const result = await Share.share({
        message: `"${quote.quote}" - ${quote.author}\n\nShared from Motivational Quotes for Gym`,
        title: 'Motivational Quote',
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log('Shared with activity type:', result.activityType);
        } else {
          console.log('Shared successfully');
        }
      } else if (result.action === Share.dismissedAction) {
        console.log('Share dismissed');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not share the quote: ' + (error as Error).message);
    }
  };

  const renderFavoriteItem = ({ item }: { item: Quote }) => (
    <View style={[
      styles.favoriteItem, 
      { backgroundColor: state.theme === 'dark' ? '#1E1E1E' : '#FFFFFF' }
    ]}>
      <Text style={[
        styles.favoriteQuote, 
        { color: state.theme === 'dark' ? '#FFFFFF' : '#000000' }
      ]}>
        "{item.quote}"
      </Text>
      
      <Text style={[
        styles.favoriteAuthor, 
        { color: state.theme === 'dark' ? '#BBBBBB' : '#666666' }
      ]}>
        - {item.author}
      </Text>
      
      <View style={styles.favoriteActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleShare(item)}
        >
          <MaterialIcons 
            name="share" 
            size={24} 
            color={state.theme === 'dark' ? '#FFFFFF' : '#000000'} 
          />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleRemoveFavorite(item.id)}
        >
          <MaterialIcons 
            name="delete" 
            size={24} 
            color="#FF4757" 
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={[
      styles.container, 
      { backgroundColor: state.theme === 'dark' ? '#121212' : '#F5F5F5' }
    ]}>
      <Text style={[
        styles.header, 
        { color: state.theme === 'dark' ? '#FFFFFF' : '#000000' }
      ]}>
        Your Favorite Quotes
      </Text>
      
      {state.favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialIcons 
            name="favorite-border" 
            size={60} 
            color={state.theme === 'dark' ? '#666666' : '#CCCCCC'} 
          />
          <Text style={[
            styles.emptyText, 
            { color: state.theme === 'dark' ? '#AAAAAA' : '#888888' }
          ]}>
            No favorite quotes yet. Tap the heart icon on quotes to save them here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={state.favorites}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderFavoriteItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 20,
  },
  favoriteItem: {
    padding: 20,
    marginVertical: 10,
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  favoriteQuote: {
    fontSize: 18,
    lineHeight: 26,
    marginBottom: 10,
  },
  favoriteAuthor: {
    fontSize: 16,
    fontStyle: 'italic',
    marginBottom: 15,
    textAlign: 'right',
  },
  favoriteActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: 15,
    padding: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
    paddingHorizontal: 20,
  },
});

export default FavoritesScreen;