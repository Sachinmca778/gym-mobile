import React, { useState } from 'react';
import { View, ScrollView, Alert, Switch, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { PremiumCard, PremiumHeader, PremiumButton } from '../../components';
import { spacing, typography } from '../../theme';
import { Platform } from 'react-native';

const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors, isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleLogout = async () => {
    if (Platform.OS === 'web') {
      const ok = window.confirm('Are you sure you want to logout?');
      if (!ok) return;
    } else {
      return new Promise((resolve) => {
        Alert.alert(
          'Logout',
          'Are you sure you want to logout?',
          [
            { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
            {
              text: 'Logout',
              style: 'destructive',
              onPress: () => resolve(true),
            },
          ],
          { cancelable: false }
        );
      }).then(async (confirmed) => {
        if (!confirmed) return;
        performLogout();
      });
    }

    performLogout();
  };

  const performLogout = async () => {
    try {
      await logout();
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch (error) {
      console.error('[v0] Logout error:', error);
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    }
  };

  const menuItems = [
    {
      icon: 'credit-card',
      title: 'Payment History',
      subtitle: 'View your transactions',
      onPress: () => navigation.navigate('MyPaymentHistory'),
    },
    {
      icon: 'bell',
      title: 'Notifications',
      subtitle: 'Manage notification settings',
      hasSwitch: true,
      value: notificationsEnabled,
      onToggle: setNotificationsEnabled,
    },
    {
      icon: 'moon' as const,
      title: isDark ? 'Light Mode' : 'Dark Mode',
      subtitle: 'Toggle theme',
      onPress: toggleTheme,
    },
    {
      icon: 'shield-check',
      title: 'Privacy & Security',
      subtitle: 'Manage your privacy settings',
      onPress: () => Alert.alert('Info', 'Coming soon'),
    },
    {
      icon: 'help-circle',
      title: 'Help & Support',
      subtitle: 'Get help and support',
      onPress: () => Alert.alert('Info', 'Coming soon'),
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }} edges={['top', 'left', 'right']}>
      <PremiumHeader title="Profile" />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: spacing.padding.base,
          paddingVertical: spacing.padding.lg,
          paddingBottom: spacing.padding.xxxl,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* User Info Card */}
        <PremiumCard variant="elevated" style={{ marginBottom: spacing.margin.xl }}>
          <View style={{ alignItems: 'center' }}>
            <View
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                backgroundColor: themeColors.primary,
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: spacing.margin.lg,
                opacity: 0.8,
              }}
            >
              <Text
                style={{
                  color: '#ffffff',
                  fontSize: 32,
                  fontWeight: 'bold',
                }}
              >
                {user?.username?.charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text
              style={{
                ...typography.h2,
                color: themeColors.text,
                marginBottom: spacing.margin.xs,
                textAlign: 'center',
              }}
            >
              {user?.username}
            </Text>
            <Text
              style={{
                ...typography.body,
                color: themeColors.textSecondary,
                marginBottom: spacing.margin.xs,
                textAlign: 'center',
              }}
            >
              {user?.role}
            </Text>
            <View
              style={{
                paddingHorizontal: spacing.padding.base,
                paddingVertical: spacing.padding.xs,
                borderRadius: spacing.radius.md,
                backgroundColor: themeColors.primary + '20',
                marginTop: spacing.margin.base,
              }}
            >
              <Text
                style={{
                  ...typography.caption,
                  color: themeColors.primary,
                  fontWeight: '600',
                }}
              >
                Admin Account
              </Text>
            </View>
          </View>
        </PremiumCard>

        {/* Menu Items */}
        <View style={{ gap: spacing.gap.base, marginBottom: spacing.margin.xl }}>
          {menuItems.map((item, index) => (
            <PremiumCard
              key={index}
              variant="elevated"
              onPress={!item.hasSwitch ? item.onPress : undefined}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                      backgroundColor: themeColors.primary + '20',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginRight: spacing.margin.base,
                    }}
                  >
                    <MaterialCommunityIcons
                      name={item.icon as any}
                      size={20}
                      color={themeColors.primary}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        ...typography.bodyEmphasized,
                        color: themeColors.text,
                        marginBottom: spacing.margin.xs,
                      }}
                    >
                      {item.title}
                    </Text>
                    <Text
                      style={{
                        ...typography.bodySmall,
                        color: themeColors.textSecondary,
                      }}
                    >
                      {item.subtitle}
                    </Text>
                  </View>
                </View>
                {item.hasSwitch ? (
                  <Switch
                    value={item.value}
                    onValueChange={item.onToggle}
                    trackColor={{ false: themeColors.border, true: themeColors.primary + '80' }}
                    thumbColor={item.value ? themeColors.primary : themeColors.textSecondary}
                  />
                ) : (
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={20}
                    color={themeColors.textSecondary}
                  />
                )}
              </View>
            </PremiumCard>
          ))}
        </View>

        {/* Logout Button */}
        <PremiumButton
          onPress={handleLogout}
          title="Logout"
          variant="danger"
          size="lg"
          fullWidth
          icon={<MaterialCommunityIcons name="logout" size={20} color="#ffffff" />}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
