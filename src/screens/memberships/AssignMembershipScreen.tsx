import React, { useState, useEffect } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Alert, Platform, FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeContext';
import { PremiumInput, PremiumButton, PremiumHeader, PremiumCard } from '../../components';
import { spacing, typography } from '../../theme';
import api from '../../api/api';
import { Member, MembershipPlan, MemberMembershipForm } from '../../types';

const AssignMembershipScreen = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors } = useTheme();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [members, setMembers] = useState<Member[]>([]);
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [showMembers, setShowMembers] = useState(false);
  const [showPlans, setShowPlans] = useState(false);
  const [memberSearch, setMemberSearch] = useState('');
  const [formData, setFormData] = useState<MemberMembershipForm>({
    memberId: 0,
    planId: 0,
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    amountPaid: 0,
    autoRenewal: false,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [membersRes, plansRes] = await Promise.all([
        api.get('/gym/members/all'),
        api.get('/gym/membership_plans/active'),
      ]);
      setMembers(membersRes.data);
      setPlans(plansRes.data);
    } catch (error) {
      console.error('[v0] Error fetching data:', error);
      Alert.alert('Error', 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedMember || !selectedPlan || !formData.startDate || !formData.endDate) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/gym/member_memberships/assign', {
        ...formData,
        memberId: selectedMember.id,
        planId: selectedPlan.id,
      });
      Alert.alert('Success', 'Membership assigned!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error('[v0] Error assigning membership:', error);
      Alert.alert('Error', 'Failed to assign membership');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredMembers = members.filter(m =>
    `${m.firstName} ${m.lastName}`.toLowerCase().includes(memberSearch.toLowerCase())
  );

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
        <PremiumHeader title="Assign Membership" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
      <PremiumHeader title="Assign Membership" />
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
              <PremiumButton
                onPress={() => setShowMembers(!showMembers)}
                title={selectedMember ? `${selectedMember.firstName} ${selectedMember.lastName}` : 'Choose member'}
                variant={selectedMember ? 'primary' : 'secondary'}
                size="lg"
                fullWidth
              />
              {showMembers && (
                <View style={{ marginTop: spacing.margin.base, maxHeight: 300 }}>
                  <PremiumInput
                    placeholder="Search members..."
                    value={memberSearch}
                    onChangeText={setMemberSearch}
                  />
                  <FlatList
                    data={filteredMembers}
                    keyExtractor={item => item.id.toString()}
                    scrollEnabled={false}
                    renderItem={({ item }) => (
                      <PremiumButton
                        onPress={() => {
                          setSelectedMember(item);
                          setShowMembers(false);
                        }}
                        title={`${item.firstName} ${item.lastName}`}
                        variant="secondary"
                        size="md"
                        fullWidth
                        style={{ marginTop: spacing.margin.xs }}
                      />
                    )}
                  />
                </View>
              )}
            </View>

            {/* Plan Selection */}
            <View>
              <Text style={{ ...typography.bodySmallEmphasized, color: themeColors.text, marginBottom: spacing.margin.xs }}>
                Select Plan *
              </Text>
              <PremiumButton
                onPress={() => setShowPlans(!showPlans)}
                title={selectedPlan ? selectedPlan.name : 'Choose plan'}
                variant={selectedPlan ? 'primary' : 'secondary'}
                size="lg"
                fullWidth
              />
              {showPlans && (
                <View style={{ marginTop: spacing.margin.base, maxHeight: 200 }}>
                  <FlatList
                    data={plans}
                    keyExtractor={item => item.id.toString()}
                    scrollEnabled={false}
                    renderItem={({ item }) => (
                      <PremiumButton
                        onPress={() => {
                          setSelectedPlan(item);
                          setShowPlans(false);
                          const endDate = new Date(formData.startDate);
                          endDate.setMonth(endDate.getMonth() + item.durationMonths);
                          setFormData({ ...formData, endDate: endDate.toISOString().split('T')[0] });
                        }}
                        title={`${item.name} - ₹${item.price}`}
                        variant="secondary"
                        size="md"
                        fullWidth
                        style={{ marginTop: spacing.margin.xs }}
                      />
                    )}
                  />
                </View>
              )}
            </View>

            {selectedPlan && (
              <PremiumCard variant="elevated">
                <Text style={{ ...typography.body, color: themeColors.text, marginBottom: spacing.margin.xs }}>
                  Plan: {selectedPlan.name}
                </Text>
                <Text style={{ ...typography.body, color: themeColors.primary }}>
                  ₹{selectedPlan.price} for {selectedPlan.durationMonths} months
                </Text>
              </PremiumCard>
            )}

            <PremiumInput
              label="Start Date *"
              placeholder="YYYY-MM-DD"
              value={formData.startDate}
              onChangeText={(value) => setFormData({ ...formData, startDate: value })}
              editable={!submitting}
            />

            <PremiumInput
              label="End Date *"
              placeholder="YYYY-MM-DD"
              value={formData.endDate}
              onChangeText={(value) => setFormData({ ...formData, endDate: value })}
              editable={!submitting}
            />

            <PremiumInput
              label="Amount Paid (₹)"
              placeholder="0"
              value={formData.amountPaid?.toString() || ''}
              onChangeText={(value) => setFormData({ ...formData, amountPaid: parseFloat(value) || 0 })}
              editable={!submitting}
              keyboardType="numeric"
            />

            <View style={{ gap: spacing.gap.base, marginTop: spacing.margin.lg }}>
              <PremiumButton
                onPress={handleSubmit}
                title="Assign Membership"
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

export default AssignMembershipScreen;
