import React, { useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Alert, Platform, Text, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeContext';
import { PremiumInput, PremiumButton, PremiumHeader } from '../../components';
import { spacing, typography } from '../../theme';
import api from '../../api/api';
import { MembershipPlanForm } from '../../types';

const CreateMembershipPlanScreen = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors } = useTheme();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<MembershipPlanForm>({
    name: '',
    description: '',
    durationMonths: '',
    price: '',
    features: '',
    isActive: true,
  });

  const handleSubmit = async () => {
    if (!formData.name || !formData.durationMonths || !formData.price) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        durationMonths: parseInt(formData.durationMonths),
        price: parseFloat(formData.price),
        features: formData.features,
        isActive: formData.isActive,
      };

      await api.post('/gym/membership_plans/create', payload);
      Alert.alert('Success', 'Membership plan created!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error('[v0] Error creating plan:', error);
      Alert.alert('Error', 'Failed to create membership plan');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
      <PremiumHeader title="Create Membership Plan" />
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
            <PremiumInput
              label="Plan Name *"
              placeholder="e.g. Gold Membership"
              value={formData.name}
              onChangeText={(value) => setFormData({ ...formData, name: value })}
              editable={!submitting}
            />

            <PremiumInput
              label="Description"
              placeholder="Plan description"
              value={formData.description}
              onChangeText={(value) => setFormData({ ...formData, description: value })}
              editable={!submitting}
              multiline
              numberOfLines={3}
            />

            <View style={{ flexDirection: 'row', gap: spacing.gap.base }}>
              <View style={{ flex: 1 }}>
                <PremiumInput
                  label="Duration (Months) *"
                  placeholder="12"
                  value={formData.durationMonths}
                  onChangeText={(value) => setFormData({ ...formData, durationMonths: value })}
                  editable={!submitting}
                  keyboardType="numeric"
                />
              </View>
              <View style={{ flex: 1 }}>
                <PremiumInput
                  label="Price (₹) *"
                  placeholder="5000"
                  value={formData.price}
                  onChangeText={(value) => setFormData({ ...formData, price: value })}
                  editable={!submitting}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>

            <PremiumInput
              label="Features"
              placeholder="Comma-separated features (e.g. Gym Access, Personal Training, Pool)"
              value={formData.features}
              onChangeText={(value) => setFormData({ ...formData, features: value })}
              editable={!submitting}
              multiline
              numberOfLines={3}
            />

            {/* Active Toggle */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: spacing.padding.base,
                paddingVertical: spacing.padding.base,
                backgroundColor: themeColors.surface,
                borderWidth: 1,
                borderColor: themeColors.border,
                borderRadius: spacing.radius.lg,
              }}
            >
              <Text style={{ ...typography.body, color: themeColors.text }}>Active</Text>
              <Switch
                value={formData.isActive}
                onValueChange={(value) => setFormData({ ...formData, isActive: value })}
                trackColor={{ false: themeColors.border, true: themeColors.primary + '80' }}
                thumbColor={formData.isActive ? themeColors.primary : themeColors.textSecondary}
                disabled={submitting}
              />
            </View>

            <View style={{ gap: spacing.gap.base, marginTop: spacing.margin.lg }}>
              <PremiumButton
                onPress={handleSubmit}
                title="Create Plan"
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

export default CreateMembershipPlanScreen;
