import React, { useState, useEffect } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Alert, Platform, FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeContext';
import { PremiumInput, PremiumButton, PremiumHeader, PremiumCard } from '../../components';
import { spacing, typography } from '../../theme';
import api from '../../api/api';
import { PaymentForm, UserSearchResult, MembershipPlanSelect } from '../../types';

const CreatePaymentScreen = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors } = useTheme();
  const [submitting, setSubmitting] = useState(false);
  const [memberSearch, setMemberSearch] = useState('');
  const [memberResults, setMemberResults] = useState<UserSearchResult[]>([]);
  const [showMembers, setShowMembers] = useState(false);
  const [selectedMember, setSelectedMember] = useState<UserSearchResult | null>(null);
  const [plans, setPlans] = useState<MembershipPlanSelect[]>([]);
  const [formData, setFormData] = useState<PaymentForm>({
    userId: 0,
    amount: 0,
    paymentMethod: 'UPI',
    status: 'COMPLETED',
    paymentDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await api.get('/gym/membership_plans/active');
      setPlans(response.data);
    } catch (error) {
      console.error('[v0] Error fetching plans:', error);
    }
  };

  const searchMembers = async (term: string) => {
    if (!term || term.length < 2) {
      setMemberResults([]);
      return;
    }
    try {
      const response = await api.get(`/gym/users/search?searchTerm=${term}`);
      setMemberResults(response.data);
    } catch (error) {
      console.error('[v0] Error searching members:', error);
    }
  };

  const handleSubmit = async () => {
    if (!selectedMember || !formData.amount) {
      Alert.alert('Error', 'Please select a member and enter amount');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/gym/payments/record', {
        ...formData,
        userId: selectedMember.id,
      });
      Alert.alert('Success', 'Payment recorded!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error('[v0] Error recording payment:', error);
      Alert.alert('Error', 'Failed to record payment');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
      <PremiumHeader title="Record Payment" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: spacing.padding.base,
            paddingVertical: spacing.padding.lg,
            paddingBottom: spacing.padding.xxxl,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ gap: spacing.gap.lg }}>
            {/* Member Selection */}
            <View>
              <Text style={{ ...typography.bodySmallEmphasized, color: themeColors.text, marginBottom: spacing.margin.xs }}>
                Select Member *
              </Text>
              <PremiumInput
                placeholder="Search member..."
                value={memberSearch}
                onChangeText={(value) => {
                  setMemberSearch(value);
                  searchMembers(value);
                  setShowMembers(true);
                }}
              />
              {showMembers && memberResults.length > 0 && (
                <View style={{ marginTop: spacing.margin.base, maxHeight: 250 }}>
                  <FlatList
                    data={memberResults}
                    keyExtractor={item => item.id.toString()}
                    scrollEnabled={false}
                    renderItem={({ item }) => (
                      <PremiumButton
                        onPress={() => {
                          setSelectedMember(item);
                          setShowMembers(false);
                          setMemberSearch('');
                        }}
                        title={`${item.firstName || ''} ${item.lastName || ''}`}
                        variant="secondary"
                        size="md"
                        fullWidth
                        style={{ marginTop: spacing.margin.xs }}
                      />
                    )}
                  />
                </View>
              )}
              {selectedMember && (
                <PremiumCard variant="elevated" style={{ marginTop: spacing.margin.base }}>
                  <Text style={{ ...typography.body, color: themeColors.text }}>
                    {selectedMember.firstName} {selectedMember.lastName}
                  </Text>
                </PremiumCard>
              )}
            </View>

            <PremiumInput
              label="Amount (₹) *"
              placeholder="Enter amount"
              value={formData.amount?.toString() || ''}
              onChangeText={(value) => setFormData({ ...formData, amount: parseFloat(value) || 0 })}
              editable={!submitting}
              keyboardType="numeric"
            />

            <PremiumInput
              label="Payment Method"
              placeholder="UPI, Cash, Card"
              value={formData.paymentMethod}
              onChangeText={(value) => setFormData({ ...formData, paymentMethod: value })}
              editable={!submitting}
            />

            <PremiumInput
              label="Payment Date"
              placeholder="YYYY-MM-DD"
              value={formData.paymentDate}
              onChangeText={(value) => setFormData({ ...formData, paymentDate: value })}
              editable={!submitting}
            />

            <View style={{ gap: spacing.gap.base, marginTop: spacing.margin.lg }}>
              <PremiumButton
                onPress={handleSubmit}
                title="Record Payment"
                variant="primary"
                size="lg"
                loading={submitting}
                fullWidth
              />
              <PremiumButton
                onPress={() => navigation.goBack()}
                title="Cancel"
                variant="secondary"
                size="lg"
                fullWidth
                disabled={submitting}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreatePaymentScreen;
