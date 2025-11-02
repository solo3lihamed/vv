// context/AppContext.tsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Quote {
  id: number;
  quote: string;
  author: string;
  category: string;
}

interface AppState {
  favorites: Quote[];
  theme: 'light' | 'dark';
  notificationEnabled: boolean;
}

type AppAction =
  | { type: 'ADD_FAVORITE'; payload: Quote }
  | { type: 'REMOVE_FAVORITE'; payload: number }
  | { type: 'TOGGLE_THEME' }
  | { type: 'TOGGLE_NOTIFICATION'; payload: boolean }
  | { type: 'LOAD_STATE'; payload: AppState };

const initialState: AppState = {
  favorites: [],
  theme: 'dark',
  notificationEnabled: true,
};

const AppContext = createContext<{
  state: AppState;
  addFavorite: (quote: Quote) => void;
  removeFavorite: (id: number) => void;
  toggleTheme: () => void;
  toggleNotification: (enabled: boolean) => void;
  isFavorite: (id: number) => boolean;
}>({
  state: initialState,
  addFavorite: () => {},
  removeFavorite: () => {},
  toggleTheme: () => {},
  toggleNotification: () => {},
  isFavorite: () => false,
});

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'ADD_FAVORITE':
      return {
        ...state,
        favorites: [...state.favorites, action.payload],
      };
    case 'REMOVE_FAVORITE':
      return {
        ...state,
        favorites: state.favorites.filter(quote => quote.id !== action.payload),
      };
    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light',
      };
    case 'TOGGLE_NOTIFICATION':
      return {
        ...state,
        notificationEnabled: action.payload,
      };
    case 'LOAD_STATE':
      return action.payload;
    default:
      return state;
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    loadState();
  }, []);

  useEffect(() => {
    saveState();
  }, [state]);

  const loadState = async () => {
    try {
      const savedState = await AsyncStorage.getItem('AppState');
      if (savedState) {
        dispatch({ type: 'LOAD_STATE', payload: JSON.parse(savedState) });
      }
    } catch (error) {
      console.error('Failed to load app state:', error);
    }
  };

  const saveState = async () => {
    try {
      await AsyncStorage.setItem('AppState', JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save app state:', error);
    }
  };

  const addFavorite = (quote: Quote) => {
    dispatch({ type: 'ADD_FAVORITE', payload: quote });
  };

  const removeFavorite = (id: number) => {
    dispatch({ type: 'REMOVE_FAVORITE', payload: id });
  };

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  const toggleNotification = (enabled: boolean) => {
    dispatch({ type: 'TOGGLE_NOTIFICATION', payload: enabled });
  };

  const isFavorite = (id: number): boolean => {
    return state.favorites.some(quote => quote.id === id);
  };

  return (
    <AppContext.Provider
      value={{
        state,
        addFavorite,
        removeFavorite,
        toggleTheme,
        toggleNotification,
        isFavorite,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};