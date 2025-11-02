import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Share, 
  Alert,
  ScrollView,
  RefreshControl
} from 'react-native';
import { useAppContext } from '../context/AppContext';
import { getTodaysQuote, getRandomQuote, Quote } from '../utils/quotes';
import { MaterialIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';

// Define background colors for different themes
const BACKGROUND_COLORS = [
  ['#1a2a6c', '#b21f1f', '#1a2a6c'], // Strong red/blue
  ['#3a1c71', '#d76d77', '#ffaf7b'], // Purple to orange
  ['#141E30', '#243B55', '#141E30'], // Dark blue
  ['#5C258D', '#4389A2', '#5C258D'], // Purple to teal
];

export default function HomeScreen() {
  const { state, addFavorite, removeFavorite, isFavorite } = useAppContext();
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [backgroundColors, setBackgroundColors] = useState(BACKGROUND_COLORS[0]);

  useEffect(() => {
    loadTodaysQuote();
  }, []);

  useEffect(() => {
    if (currentQuote) {
      setIsFavorited(isFavorite(currentQuote.id));
    }
  }, [currentQuote, state.favorites]);

  const loadTodaysQuote = () => {
    const quote = getTodaysQuote();
    setCurrentQuote(quote);
    // Randomly select a background
    const randomIndex = Math.floor(Math.random() * BACKGROUND_COLORS.length);
    setBackgroundColors(BACKGROUND_COLORS[randomIndex]);
  };

  const loadRandomQuote = () => {
    const quote = getRandomQuote();
    setCurrentQuote(quote);
    // Change to a different background
    const randomIndex = Math.floor(Math.random() * BACKGROUND_COLORS.length);
    setBackgroundColors(BACKGROUND_COLORS[randomIndex]);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadRandomQuote();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const toggleFavorite = () => {
    if (!currentQuote) return;

    if (isFavorited) {
      removeFavorite(currentQuote.id);
      setIsFavorited(false);
    } else {
      addFavorite(currentQuote);
      setIsFavorited(true);
    }
  };

  const handleShare = async () => {
    if (!currentQuote) return;

    try {
      const result = await Share.share({
        message: `"${currentQuote.quote}" - ${currentQuote.author}\n\nShared from Motivational Quotes for Gym`,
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

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Discipline': '#FF6B6B',
      'Focus': '#4ECDC4',
      'Strength': '#45B7D1',
      'Motivation': '#96CEB4',
      'Mindset': '#FFEAA7',
    };
    return colors[category] || '#DDDDDD';
  };

  // Create a gradient effect using multiple Views
  const renderGradientBackground = () => {
    return (
      <View style={[styles.background, { backgroundColor: backgroundColors[0] }]}>
        <View style={[styles.gradientLayer, { backgroundColor: backgroundColors[1], opacity: 0.7 }]} />
        <View style={[styles.gradientLayer, { backgroundColor: backgroundColors[2], opacity: 0.5 }]} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {renderGradientBackground()}
      <View style={styles.content}>
        <View style={styles.header}>
          <Link href="/favorites" asChild>
            <TouchableOpacity style={styles.navButton}>
              <MaterialIcons 
                name="favorite" 
                size={28} 
                color={state.theme === 'dark' ? '#FFFFFF' : '#000000'} 
              />
            </TouchableOpacity>
          </Link>
          
          <Text style={[
            styles.title, 
            { color: state.theme === 'dark' ? '#FFFFFF' : '#000000' }
          ]}>
            Gym Quotes
          </Text>
          
          <Link href="/settings" asChild>
            <TouchableOpacity style={styles.navButton}>
              <MaterialIcons 
                name="settings" 
                size={28} 
                color={state.theme === 'dark' ? '#FFFFFF' : '#000000'} 
              />
            </TouchableOpacity>
          </Link>
        </View>
        
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl 
              refreshing={refreshing} 
              onRefresh={onRefresh}
              tintColor={state.theme === 'dark' ? '#FFFFFF' : '#000000'} 
            />
          }
        >
          <View style={styles.quoteContainer}>
            {currentQuote ? (
              <>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{currentQuote.category}</Text>
                </View>
                
                <Text style={[
                  styles.quoteText, 
                  { color: state.theme === 'dark' ? '#FFFFFF' : '#000000' }
                ]}>
                  "{currentQuote.quote}"
                </Text>
                
                <Text style={[
                  styles.authorText, 
                  { color: state.theme === 'dark' ? '#BBBBBB' : '#666666' }
                ]}>
                  - {currentQuote.author}
                </Text>
              </>
            ) : (
              <Text style={[
                styles.quoteText, 
                { color: state.theme === 'dark' ? '#FFFFFF' : '#000000' }
              ]}>
                Loading your motivation...
              </Text>
            )}
          </View>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={toggleFavorite}
            >
              <MaterialIcons 
                name={isFavorited ? "favorite" : "favorite-border"} 
                size={30} 
                color={isFavorited ? "#FF4757" : (state.theme === 'dark' ? '#FFFFFF' : '#000000')} 
              />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={handleShare}
            >
              <MaterialIcons 
                name="share" 
                size={30} 
                color={state.theme === 'dark' ? '#FFFFFF' : '#000000'} 
              />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={loadRandomQuote}
            >
              <MaterialIcons 
                name="refresh" 
                size={30} 
                color={state.theme === 'dark' ? '#FFFFFF' : '#000000'} 
              />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gradientLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  navButton: {
    padding: 10,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  quoteContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 50,
  },
  categoryBadge: {
    backgroundColor: '#4ECDC4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 20,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  quoteText: {
    fontSize: 24,
    textAlign: 'center',
    lineHeight: 36,
    fontFamily: 'serif',
    fontWeight: '300',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  authorText: {
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  iconButton: {
    padding: 15,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
