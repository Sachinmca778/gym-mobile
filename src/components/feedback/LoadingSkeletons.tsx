import React, { useEffect } from 'react';
import { View, ViewStyle, Animated } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { spacing } from '../../theme';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
  animated?: boolean;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 16,
  borderRadius = spacing.radius.md,
  style,
  animated = true,
}) => {
  const { colors: themeColors, isDark } = useTheme();
  const opacity = React.useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    if (!animated) return;

    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.6,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [animated, opacity]);

  const skeletonStyle: ViewStyle = {
    width,
    height,
    borderRadius,
    backgroundColor: isDark ? '#1a1a1a' : '#e5e5e5',
    ...style,
  };

  if (animated) {
    return <Animated.View style={[skeletonStyle, { opacity }]} />;
  }

  return <View style={skeletonStyle} />;
};

interface CardSkeletonProps {
  lines?: number;
  style?: ViewStyle;
}

export const CardSkeleton: React.FC<CardSkeletonProps> = ({ lines = 3, style }) => {
  return (
    <View
      style={{
        gap: spacing.gap.base,
        ...style,
      }}
    >
      <Skeleton height={20} width="80%" />
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height={16}
          width={i === lines - 1 ? '60%' : '100%'}
        />
      ))}
    </View>
  );
};

interface ListSkeletonProps {
  itemCount?: number;
  style?: ViewStyle;
}

export const ListSkeleton: React.FC<ListSkeletonProps> = ({ itemCount = 3, style }) => {
  return (
    <View
      style={{
        gap: spacing.gap.lg,
        ...style,
      }}
    >
      {Array.from({ length: itemCount }).map((_, i) => (
        <CardSkeleton key={i} lines={2} />
      ))}
    </View>
  );
};
