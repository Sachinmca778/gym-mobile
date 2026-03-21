import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, ThemeMode, ColorScheme } from './colors';

interface ThemeContextType {
  isDark: boolean;
  colors: ColorScheme;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  currentTheme: ThemeMode;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load theme preference from storage on mount
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('theme-mode');
        if (savedTheme === 'dark' || savedTheme === 'light') {
          setIsDark(savedTheme === 'dark');
        }
      } catch (error) {
        console.error('[v0] Error loading theme:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadTheme();
  }, []);

  const toggleTheme = useCallback(async () => {
    try {
      const newMode = isDark ? 'light' : 'dark';
      setIsDark(!isDark);
      await AsyncStorage.setItem('theme-mode', newMode);
    } catch (error) {
      console.error('[v0] Error saving theme:', error);
    }
  }, [isDark]);

  const setTheme = useCallback(async (mode: ThemeMode) => {
    try {
      setIsDark(mode === 'dark');
      await AsyncStorage.setItem('theme-mode', mode);
    } catch (error) {
      console.error('[v0] Error setting theme:', error);
    }
  }, []);

  if (!isLoaded) {
    // Return a default theme while loading
    return (
      <ThemeContext.Provider
        value={{
          isDark: false,
          colors: colors.light,
          toggleTheme,
          setTheme,
          currentTheme: 'light',
        }}
      >
        {children}
      </ThemeContext.Provider>
    );
  }

  const currentTheme: ThemeMode = isDark ? 'dark' : 'light';
  const currentColors = isDark ? colors.dark : colors.light;

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        colors: currentColors,
        toggleTheme,
        setTheme,
        currentTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
