import React, { useEffect, useState } from 'react';
import { View, FlatList, RefreshControl, Alert, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme/ThemeContext';
import { PremiumCard, PremiumHeader, PremiumButton, EmptyState, ListSkeleton } from '../../components';
import { spacing, typography } from '../../theme';
import api from '../../api/api';
import { Gym } from '../../types';
import { GYM_ENDPOINTS } from '../../utils/constants';

const GymsScreen = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors } = useTheme();
  const [gyms, setGyms] = useState<Gym[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchGyms();
  }, []);

  const fetchGyms = async () => {
    try {
      const response = await api.get('/gym/gyms/active');
      setGyms(response.data);
    } catch (error) {
      console.error('[v0] Error fetching gyms:', error);
      Alert.alert('Error', 'Failed to fetch gyms');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchGyms();
    setRefreshing(false);
  };

  const handleDelete = (gym: Gym) => {
    Alert.alert(
      'Delete Gym',
      `Are you sure you want to delete "${gym.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await api.delete(GYM_ENDPOINTS.DELETE(gym.id));
              setGyms(gyms.filter(g => g.id !== gym.id));
              Alert.alert('Success', 'Gym deleted successfully');
            } catch (error) {
              console.error('[v0] Error deleting gym:', error);
              Alert.alert('Error', 'Failed to delete gym');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
        <PremiumHeader title="Gyms" />
        <View style={{ flex: 1, paddingHorizontal: spacing.padding.base, paddingTop: spacing.padding.lg }}>
          <ListSkeleton itemCount={5} />
        </View>
      </SafeAreaView>
    );
  }

  const renderGymItem = ({ item }: { item: Gym }) => (
    <PremiumCard
      variant="elevated"
      onPress={() => navigation.navigate('GymDetail', { gymId: item.id })}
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
              ...typography.bodySmall,
              color: themeColors.textSecondary,
              marginBottom: spacing.margin.xs,
            }}
          >
            {item.address}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: spacing.margin.xs }}>
            <Text
              style={{
                ...typography.caption,
                color: themeColors.textTertiary,
                marginRight: spacing.margin.base,
              }}
            >
              {item.phone}
            </Text>
            {item.isActive && (
              <View
                style={{
                  paddingHorizontal: spacing.padding.sm,
                  paddingVertical: spacing.padding.xs,
                  borderRadius: spacing.radius.md,
                  backgroundColor: themeColors.success + '20',
                }}
              >
                <Text
                  style={{
                    ...typography.caption,
                    color: themeColors.success,
                    fontWeight: '600',
                  }}
                >
                  Active
                </Text>
              </View>
            )}
          </View>
        </View>
        <PremiumButton
          onPress={() => handleDelete(item)}
          variant="danger"
          size="sm"
          icon={<MaterialCommunityIcons name="delete" size={16} color="#ffffff" />}
        />
      </View>
    </PremiumCard>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }} edges={['top', 'left', 'right']}>
      <PremiumHeader title="Gyms" subtitle={`${gyms.length} locations`} />

      <FlatList
        data={gyms}
        keyExtractor={item => item.id.toString()}
        renderItem={renderGymItem}
        contentContainerStyle={{
          paddingHorizontal: spacing.padding.base,
          paddingVertical: spacing.padding.base,
          paddingBottom: spacing.padding.xxxl,
        }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <EmptyState
            title="No gyms found"
            description="Create a new gym to get started"
            action={
              <PremiumButton
                onPress={() => navigation.navigate('CreateGym')}
                title="Add Gym"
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
          onPress={() => navigation.navigate('CreateGym')}
          title="Add Gym"
          variant="primary"
          size="lg"
          icon={<MaterialCommunityIcons name="plus" size={20} color="#ffffff" />}
        />
      </View>
    </SafeAreaView>
  );
};

export default GymsScreen;
