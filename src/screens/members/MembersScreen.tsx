import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme/ThemeContext';
import api from '../../api/api';
import { Member } from '../../types';
import { PremiumCard, PremiumHeader, PremiumInput, PremiumButton, EmptyState, ListSkeleton } from '../../components';
import { spacing, typography } from '../../theme';

const MembersScreen = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors } = useTheme();
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);

  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = members.filter(
        (member) =>
          member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.phone?.includes(searchTerm)
      );
      setFilteredMembers(filtered);
    } else {
      setFilteredMembers(members);
    }
  }, [searchTerm, members]);

  const fetchMembers = async () => {
    try {
      const response = await api.get('/gym/members/all');
      setMembers(response.data);
      setFilteredMembers(response.data);
    } catch (error) {
      console.error('[v0] Error fetching members:', error);
      Alert.alert('Error', 'Failed to fetch members');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchMembers();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return '#10B981';
      case 'EXPIRED':
        return '#EF4444';
      case 'INACTIVE':
        return '#F59E0B';
      default:
        return '#64748B';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return themeColors.success;
      case 'EXPIRED':
        return themeColors.danger;
      case 'INACTIVE':
        return themeColors.warning;
      default:
        return themeColors.textSecondary;
    }
  };

  const renderMemberItem = ({ item }: { item: Member }) => (
    <PremiumCard
      onPress={() => navigation.navigate('MemberDetail', { memberId: item.id })}
      variant="elevated"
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
              {item.email || 'No email'}
            </Text>
            <Text
              style={{
                ...typography.caption,
                color: themeColors.textTertiary,
              }}
            >
              {item.phone}
            </Text>
          </View>
        </View>
        <View style={{ alignItems: 'flex-end', marginLeft: spacing.margin.base }}>
          <View
            style={{
              paddingHorizontal: spacing.padding.sm,
              paddingVertical: spacing.padding.xs,
              borderRadius: spacing.radius.md,
              backgroundColor: getStatusColor(item.status) + '20',
              marginBottom: spacing.margin.sm,
            }}
          >
            <Text
              style={{
                ...typography.caption,
                color: getStatusColor(item.status),
                fontWeight: '600',
              }}
            >
              {item.status}
            </Text>
          </View>
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color={themeColors.textSecondary}
          />
        </View>
      </View>
    </PremiumCard>
  );

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
        <PremiumHeader title="Members" />
        <View style={{ flex: 1, paddingHorizontal: spacing.padding.base, paddingTop: spacing.padding.lg }}>
          <ListSkeleton itemCount={5} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }} edges={['top', 'left', 'right']}>
      <PremiumHeader
        title="Members"
        subtitle={`${filteredMembers.length} members`}
      />

      <FlatList
        data={filteredMembers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderMemberItem}
        contentContainerStyle={{
          paddingHorizontal: spacing.padding.base,
          paddingVertical: spacing.padding.base,
          paddingBottom: spacing.padding.xxxl,
        }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={
          <PremiumInput
            placeholder="Search members..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            icon={<MaterialCommunityIcons name="magnify" size={20} color={themeColors.textSecondary} />}
            style={{ marginBottom: spacing.margin.lg }}
          />
        }
        ListEmptyComponent={
          <EmptyState
            icon={<MaterialCommunityIcons name="account-search-outline" size={48} color={themeColors.textSecondary} />}
            title="No members found"
            description={searchTerm ? 'Try adjusting your search' : 'Create a new member to get started'}
            action={
              <PremiumButton
                onPress={() => navigation.navigate('CreateMember')}
                title="Add Member"
                variant="primary"
                size="md"
              />
            }
          />
        }
      />

      {/* Floating Action Buttons */}
      <View
        style={{
          position: 'absolute',
          right: spacing.padding.lg,
          bottom: spacing.padding.lg,
          alignItems: 'flex-end',
          gap: spacing.gap.base,
        }}
      >
        <TouchableOpacity
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: themeColors.primary,
            opacity: 0.9,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => navigation.navigate('AssignMembership')}
        >
          <MaterialCommunityIcons name="account-plus" size={20} color="#ffffff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: themeColors.primary,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => navigation.navigate('CreateMember')}
        >
          <MaterialCommunityIcons name="plus" size={28} color="#ffffff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default MembersScreen;

