import React, { useEffect, useState } from 'react';
import { View, FlatList, RefreshControl, Alert, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme/ThemeContext';
import { PremiumCard, PremiumHeader, PremiumButton, EmptyState, ListSkeleton } from '../../components';
import { spacing, typography } from '../../theme';
import api from '../../api/api';
import { MembershipPlan } from '../../types';

const getFeaturesArray = (features: any): string[] => {
  if (Array.isArray(features)) return features;
  if (typeof features === 'string' && features) return features.split(',').map((f: string) => f.trim());
  return [];
};

const MembershipsScreen = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors } = useTheme();
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'active' | 'all'>('active');

  useEffect(() => {
    fetchMembershipPlans();
  }, [selectedTab]);

  const fetchMembershipPlans = async () => {
    try {
      const endpoint = selectedTab === 'active'
        ? '/gym/membership_plans/active'
        : '/gym/membership_plans/all';
      const response = await api.get(endpoint);
      setPlans(response.data);
    } catch (error) {
      console.error('[v0] Error fetching membership plans:', error);
      Alert.alert('Error', 'Failed to fetch membership plans');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchMembershipPlans();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
        <PremiumHeader title="Memberships" />
        <View style={{ flex: 1, paddingHorizontal: spacing.padding.base, paddingTop: spacing.padding.lg }}>
          <ListSkeleton itemCount={5} />
        </View>
      </SafeAreaView>
    );
  }

  const renderPlanItem = ({ item }: { item: MembershipPlan }) => {
    const features = getFeaturesArray(item.features);

    return (
      <PremiumCard
        variant="elevated"
        onPress={() => navigation.navigate('MembershipDetail', { planId: item.id })}
        style={{ marginBottom: spacing.margin.base }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                ...typography.bodyEmphasized,
                color: themeColors.text,
                marginBottom: spacing.margin.xs,
              }}
            >
              {item.name}
            </Text>
            <Text
              style={{
                ...typography.h3,
                color: themeColors.primary,
                marginBottom: spacing.margin.xs,
              }}
            >
              ₹{item.price}
            </Text>
            <Text
              style={{
                ...typography.bodySmall,
                color: themeColors.textSecondary,
                marginBottom: spacing.margin.base,
              }}
            >
              {item.durationMonths} month{item.durationMonths > 1 ? 's' : ''} • {features.length} features
            </Text>
            {item.description && (
              <Text
                style={{
                  ...typography.caption,
                  color: themeColors.textTertiary,
                }}
                numberOfLines={2}
              >
                {item.description}
              </Text>
            )}
          </View>
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color={themeColors.textSecondary}
          />
        </View>
      </PremiumCard>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }} edges={['top', 'left', 'right']}>
      <PremiumHeader title="Memberships" subtitle={`${plans.length} plans`} />

      <FlatList
        data={plans}
        keyExtractor={item => item.id.toString()}
        renderItem={renderPlanItem}
        contentContainerStyle={{
          paddingHorizontal: spacing.padding.base,
          paddingVertical: spacing.padding.base,
          paddingBottom: spacing.padding.xxxl,
        }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListHeaderComponent={
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.margin.lg }}>
            <PremiumButton
              onPress={() => setSelectedTab('active')}
              title="Active"
              variant={selectedTab === 'active' ? 'primary' : 'secondary'}
              size="sm"
              style={{ marginRight: spacing.margin.base }}
            />
            <PremiumButton
              onPress={() => setSelectedTab('all')}
              title="All Plans"
              variant={selectedTab === 'all' ? 'primary' : 'secondary'}
              size="sm"
            />
          </ScrollView>
        }
        ListEmptyComponent={
          <EmptyState
            title="No membership plans"
            description="Create a membership plan to get started"
            action={
              <PremiumButton
                onPress={() => navigation.navigate('CreateMembershipPlan')}
                title="Create Plan"
                variant="primary"
                size="md"
              />
            }
          />
        }
      />

      <View
        style={{
          position: 'absolute',
          right: spacing.padding.lg,
          bottom: spacing.padding.lg,
        }}
      >
        <PremiumButton
          onPress={() => navigation.navigate('CreateMembershipPlan')}
          title="Create"
          variant="primary"
          size="lg"
          icon={<MaterialCommunityIcons name="plus" size={20} color="#ffffff" />}
        />
      </View>
    </SafeAreaView>
  );
};

export default MembershipsScreen;
