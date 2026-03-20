import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../theme/ThemeContext';
import api from '../../api/api';
import { DashboardSummary } from '../../types';
import { API_BASE_URL } from '../../utils/constants';
import { getRolePermissions } from '../../utils/permissions';
import { PremiumCard, PremiumButton, PremiumHeader, EmptyState } from '../../components';
import { spacing, typography, shadows } from '../../theme';

const DashboardScreen = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { colors: themeColors, isDark } = useTheme();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);

  const permissions = getRolePermissions(user?.role || '');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/gym/members/dashboard/summary');
      setSummary(response.data);
    } catch (error) {
      console.error('[v0] Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
  };

  const performLogout = async () => {
    try {
      const token = localStorage.getItem('accessToken');
      if (token) {
        await fetch(`${API_BASE_URL}/gym/auth/logout?token=${token}`, {
          method: 'POST',
        });
      }
    } catch (error) {
      console.error('[v0] Logout API error:', error);
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('userRole');
      localStorage.removeItem('username');
      localStorage.removeItem('userId');

      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    }
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      const ok = window.confirm('Are you sure you want to logout?');
      if (ok) performLogout();
      return;
    }

    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: performLogout },
      ],
      { cancelable: true }
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <EmptyState
            title="Loading..."
            description="Fetching your dashboard data"
          />
        </View>
      </SafeAreaView>
    );
  }

  const stats = [
    { label: 'Total Users', value: summary?.totalUsers || 0, icon: 'account-group' },
    { label: 'Active Users', value: summary?.activeUsers || 0, icon: 'check-circle' },
    { label: 'Staff', value: summary?.staffCount || 0, icon: 'account-tie' },
    { label: 'Members', value: summary?.memberCount || 0, icon: 'account' },
    { label: 'Trainers', value: summary?.trainerCount || 0, icon: 'dumbbell' },
    ...(permissions.canViewFinancialReports
      ? [
          {
            label: 'Revenue',
            value: `₹${summary?.totalPaymentsCurrentMonth || 0}`,
            icon: 'currency-inr',
          },
        ]
      : []),
  ];

  const quickActions = [
    ...(permissions.canManageGyms
      ? [{ label: 'Add Gym', icon: 'home-plus', screen: 'Gyms' }]
      : []),
    ...(permissions.canCreateMembershipPlan
      ? [{ label: 'Create Plan', icon: 'card-plus', screen: 'CreateMembershipPlan' }]
      : []),
    ...(permissions.canManageUsers
      ? [{ label: 'Add User', icon: 'account-plus', screen: 'Signup' }]
      : []),
    ...(permissions.canRecordPayment
      ? [{ label: 'Record Payment', icon: 'cash-plus', screen: 'CreatePayment' }]
      : []),
    ...(permissions.canViewTrainers
      ? [{ label: 'View Trainers', icon: 'dumbbell', screen: 'Trainers' }]
      : []),
  ];

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: themeColors.background }}
      edges={['top', 'left', 'right']}
    >
      <PremiumHeader
        title="Dashboard"
        subtitle={`Welcome, ${user?.username || 'User'}`}
        rightAction={{
          icon: <MaterialCommunityIcons name="logout" size={24} color={themeColors.primary} />,
          onPress: handleLogout,
        }}
      />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: spacing.padding.base,
          paddingVertical: spacing.padding.lg,
          paddingBottom: spacing.padding.xxxl,
        }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Grid */}
        <View style={{ marginBottom: spacing.margin.xl }}>
          <Text
            style={{
              ...typography.h3,
              color: themeColors.text,
              marginBottom: spacing.margin.lg,
            }}
          >
            Overview
          </Text>
          <View style={{ gap: spacing.gap.base }}>
            {stats.map((item, index) => (
              <PremiumCard key={index} variant="elevated">
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        ...typography.bodySmallEmphasized,
                        color: themeColors.textSecondary,
                        marginBottom: spacing.margin.xs,
                      }}
                    >
                      {item.label}
                    </Text>
                    <Text
                      style={{
                        ...typography.h2,
                        color: themeColors.text,
                      }}
                    >
                      {item.value}
                    </Text>
                  </View>
                  <MaterialCommunityIcons
                    name={item.icon as any}
                    size={32}
                    color={themeColors.primary}
                    style={{ opacity: 0.3 }}
                  />
                </View>
              </PremiumCard>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        {quickActions.length > 0 && (
          <View>
            <Text
              style={{
                ...typography.h3,
                color: themeColors.text,
                marginBottom: spacing.margin.lg,
              }}
            >
              Quick Actions
            </Text>
            <View style={{ gap: spacing.gap.base }}>
              {quickActions.map((action, index) => (
                <PremiumButton
                  key={index}
                  onPress={() => navigation.navigate(action.screen)}
                  title={action.label}
                  variant="secondary"
                  size="lg"
                  fullWidth
                  icon={
                    <MaterialCommunityIcons
                      name={action.icon as any}
                      size={20}
                      color={themeColors.primary}
                    />
                  }
                />
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;
