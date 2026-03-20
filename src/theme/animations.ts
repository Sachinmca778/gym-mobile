/**
 * Animation Configuration
 * Professional, subtle animations following premium design principles
 */

export const animations = {
  // Standard timing functions
  easing: {
    // Ease-out cubic: cubic-bezier(0.16, 1, 0.3, 1)
    easeOutCubic: 'cubic-bezier(0.16, 1, 0.3, 1)',
    // Standard ease-in-out
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    // Ease-in
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    // Ease-out
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  },
  
  // Duration in milliseconds
  duration: {
    fast: 200,
    normal: 300,
    slow: 400,
    verySlow: 600,
  },
  
  // Common animation configs for React Native Animated API
  transitions: {
    // Fade in animation
    fadeIn: {
      duration: 300,
      useNativeDriver: true,
    },
    
    // Slide up animation
    slideUp: {
      duration: 300,
      useNativeDriver: true,
    },
    
    // Smooth screen transition
    screenTransition: {
      duration: 250,
      useNativeDriver: true,
    },
    
    // Button press feedback
    buttonPress: {
      duration: 150,
      useNativeDriver: true,
    },
    
    // Page load staggered animation
    pageLoad: {
      staggerDelay: 50, // 50ms between staggered items
      duration: 300,
      useNativeDriver: true,
    },
  },
  
  // Scale values for interactions
  scales: {
    buttonPressed: 0.98,
    cardHover: 1.01,
    touchFeedback: 0.95,
  },
};

/**
 * Helper function for opacity transitions
 * Used in React Native Animated
 */
export const createFadeConfig = (duration: number = 300) => ({
  duration,
  useNativeDriver: true,
});

/**
 * Helper for scale transitions
 */
export const createScaleConfig = (duration: number = 200) => ({
  duration,
  useNativeDriver: true,
});

/**
 * Page transition configuration for React Navigation
 */
export const screenTransitionConfig = {
  cardStyle: {
    opacity: 1,
  },
  transitionSpec: {
    open: {
      animation: 'timing',
      config: {
        duration: 250,
      },
    },
    close: {
      animation: 'timing',
      config: {
        duration: 250,
      },
    },
  },
};
