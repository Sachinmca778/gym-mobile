import React, { useEffect, useState } from 'react';
import { View, FlatList, RefreshControl, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme/ThemeContext';
import { PremiumCard, PremiumHeader, PremiumInput, PremiumButton, EmptyState, ListSkeleton } from '../../components';
import { spacing, typography } from '../../theme';
import api from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import { Trainer } from '../../types';
import { TRAINER_ENDPOINTS } from '../../utils/constants';
import { Text } from 'react-native';

const TrainersScreen = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors } = useTheme();
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [filteredTrainers, setFilteredTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchTrainers();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      setFilteredTrainers(
        trainers.filter(trainer =>
          trainer.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          trainer.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          trainer.specialization.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredTrainers(trainers);
    }
  }, [searchQuery, trainers]);

  const fetchTrainers = async () => {
    try {
      const response = await api.get(TRAINER_ENDPOINTS.GET_ALL);
      setTrainers(response.data);
    } catch (error) {
      console.error('[v0] Error fetching trainers:', error);
      Alert.alert('Error', 'Failed to fetch trainers');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTrainers();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
        <PremiumHeader title="Trainers" />
        <View style={{ flex: 1, paddingHorizontal: spacing.padding.base, paddingTop: spacing.padding.lg }}>
          <ListSkeleton itemCount={5} />
        </View>
      </SafeAreaView>
    );
  }

  const renderTrainerItem = ({ item }: { item: Trainer }) => (
    <PremiumCard
      variant="elevated"
      onPress={() => navigation.navigate('TrainerDetail', { trainerId: item.id })}
      style={{ marginBottom: spacing.margin.base }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: themeColors.primary,
              justifyContent: 'center',
              alignItems: 'center',
              opacity: 0.8,
            }}
          >
            <Text
              style={{
                color: '#ffffff',
                fontSize: 16,
                fontWeight: '600',
              }}
            >
              {item.firstName.charAt(0)}
              {item.lastName.charAt(0)}
            </Text>
          </View>
          <View style={{ flex: 1, marginLeft: spacing.margin.base }}>
            <Text
              style={{
                ...typography.bodyEmphasized,
                color: themeColors.text,
                marginBottom: spacing.margin.xs,
              }}
            >
              {item.firstName} {item.lastName}
            </Text>
            <Text
              style={{
                ...typography.bodySmall,
                color: themeColors.textSecondary,
                marginBottom: spacing.margin.xs,
              }}
            >
              {item.specialization}
            </Text>
            <Text
              style={{
                ...typography.caption,
                color: themeColors.textTertiary,
              }}
            >
              {item.experienceYears || 0} years exp • ₹{item.hourlyRate || 0}/hr
            </Text>
          </View>
        </View>
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={themeColors.textSecondary}
        />
      </View>
    </PremiumCard>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }} edges={['top', 'left', 'right']}>
      <PremiumHeader title="Trainers" subtitle={`${filteredTrainers.length} trainers`} />

      <FlatList
        data={filteredTrainers}
        keyExtractor={item => item.id.toString()}
        renderItem={renderTrainerItem}
        contentContainerStyle={{
          paddingHorizontal: spacing.padding.base,
          paddingVertical: spacing.padding.base,
          paddingBottom: spacing.padding.xxxl,
        }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListHeaderComponent={
          <PremiumInput
            placeholder="Search trainers..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            icon={<MaterialCommunityIcons name="magnify" size={20} color={themeColors.textSecondary} />}
            style={{ marginBottom: spacing.margin.lg }}
          />
        }
        ListEmptyComponent={
          <EmptyState
            title="No trainers found"
            description="Create a trainer profile to get started"
            action={
              <PremiumButton
                onPress={() => navigation.navigate('CreateTrainer')}
                title="Add Trainer"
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
          onPress={() => navigation.navigate('CreateTrainer')}
          title="Add Trainer"
          variant="primary"
          size="lg"
          icon={<MaterialCommunityIcons name="plus" size={20} color="#ffffff" />}
        />
      </View>
    </SafeAreaView>
  );
};

export default TrainersScreen;
