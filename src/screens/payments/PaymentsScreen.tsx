import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, RefreshControl, Alert, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme/ThemeContext';
import { PremiumCard, PremiumHeader, PremiumInput, PremiumButton, EmptyState, ListSkeleton } from '../../components';
import { spacing, typography } from '../../theme';
import api from '../../api/api';
import { Payment, PaymentSummary } from '../../types';

type FilterType = 'RECENT' | 'TODAY_EXPIRES' | 'UPCOMING_7_DAYS' | 'OVERDUES';

interface PaginatedResponse {
  content: Payment[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

const filterOptions: { label: string; value: FilterType; icon: string }[] = [
  { label: 'Recent Transactions', value: 'RECENT', icon: 'history' },
  { label: 'Today Expires', value: 'TODAY_EXPIRES', icon: 'calendar-today' },
  { label: 'Upcoming (7 Days)', value: 'UPCOMING_7_DAYS', icon: 'calendar-week' },
  { label: 'Overdues', value: 'OVERDUES', icon: 'alert-circle' },
];

const PaymentsScreen = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors } = useTheme();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [summary, setSummary] = useState<PaymentSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('RECENT');

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const params = { filter: selectedFilter, page: 0, size: 50 };

      const [paymentsRes, summaryRes] = await Promise.all([
        api.get('/gym/payments/all_payments', { params }),
        api.get('/gym/payments/summary').catch(() => ({ data: null })),
      ]);

      const paymentsData = paymentsRes.data;
      setPayments(Array.isArray(paymentsData.content) ? paymentsData.content : []);
      setSummary(summaryRes.data);
    } catch (error) {
      console.error('[v0] Error fetching payments:', error);
      Alert.alert('Error', 'Failed to fetch payments');
    } finally {
      setLoading(false);
    }
  }, [selectedFilter]);

  useEffect(() => {
    fetchData();
  }, [fetchData, selectedFilter]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return themeColors.success;
      case 'PENDING':
        return themeColors.warning;
      case 'OVERDUE':
        return themeColors.danger;
      default:
        return themeColors.textSecondary;
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
        <PremiumHeader title="Payments" />
        <View style={{ flex: 1, paddingHorizontal: spacing.padding.base, paddingTop: spacing.padding.lg }}>
          <ListSkeleton itemCount={5} />
        </View>
      </SafeAreaView>
    );
  }

  const renderPaymentItem = ({ item }: { item: Payment }) => (
    <PremiumCard
      variant="elevated"
      onPress={() => navigation.navigate('PaymentDetail', { paymentId: item.id })}
      style={{ marginBottom: spacing.margin.base }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              ...typography.bodyEmphasized,
              color: themeColors.text,
              marginBottom: spacing.margin.xs,
            }}
          >
            ₹{item.amount || 0}
          </Text>
          <Text
            style={{
              ...typography.bodySmall,
              color: themeColors.textSecondary,
              marginBottom: spacing.margin.xs,
            }}
          >
            {item.memberName || item.description}
          </Text>
          <Text
            style={{
              ...typography.caption,
              color: themeColors.textTertiary,
            }}
          >
            {new Date(item.paymentDate || '').toLocaleDateString()}
          </Text>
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

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }} edges={['top', 'left', 'right']}>
      <PremiumHeader title="Payments" subtitle={`${payments.length} transactions`} />

      <FlatList
        data={payments}
        keyExtractor={item => item.id.toString()}
        renderItem={renderPaymentItem}
        contentContainerStyle={{
          paddingHorizontal: spacing.padding.base,
          paddingVertical: spacing.padding.base,
          paddingBottom: spacing.padding.xxxl,
        }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.margin.lg }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.margin.lg }}>
              {filterOptions.map((option) => (
                <PremiumButton
                  key={option.value}
                  onPress={() => setSelectedFilter(option.value)}
                  title={option.label}
                  variant={selectedFilter === option.value ? 'primary' : 'secondary'}
                  size="sm"
                  style={{ marginRight: spacing.margin.base }}
                />
              ))}
            </ScrollView>

            {summary && (
              <View style={{ gap: spacing.gap.base }}>
                <PremiumCard variant="elevated">
                  <Text
                    style={{
                      ...typography.caption,
                      color: themeColors.textSecondary,
                      marginBottom: spacing.margin.xs,
                    }}
                  >
                    Total Revenue
                  </Text>
                  <Text style={{ ...typography.h2, color: themeColors.text }}>
                    ₹{summary.totalRevenue || 0}
                  </Text>
                </PremiumCard>
              </View>
            )}
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="No payments found"
            description="Record a new payment to get started"
            action={
              <PremiumButton
                onPress={() => navigation.navigate('CreatePayment')}
                title="Record Payment"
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
          onPress={() => navigation.navigate('CreatePayment')}
          title="Add Payment"
          variant="primary"
          size="lg"
          icon={<MaterialCommunityIcons name="plus" size={20} color="#ffffff" />}
        />
      </View>
    </SafeAreaView>
  );
};

export default PaymentsScreen;
