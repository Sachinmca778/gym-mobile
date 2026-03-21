import React, { useState, useEffect } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Alert, Platform, Text, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeContext';
import { PremiumInput, PremiumButton, PremiumHeader } from '../../components';
import { spacing, typography } from '../../theme';
import api from '../../api/api';
import { GymForm } from '../../types';
import { GYM_ENDPOINTS } from '../../utils/constants';

const CreateGymScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { colors: themeColors } = useTheme();
  const gymId = route.params?.gymId;

  const [loading, setLoading] = useState(!!gymId);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<GymForm>({
    gymCode: '',
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    openingTime: '06:00',
    closingTime: '22:00',
    isActive: true,
  });

  useEffect(() => {
    if (gymId) fetchGymData();
  }, [gymId]);

  const fetchGymData = async () => {
    try {
      const response = await api.get(GYM_ENDPOINTS.GET_BY_ID(gymId));
      setFormData(response.data);
    } catch (error) {
      console.error('[v0] Error fetching gym:', error);
      Alert.alert('Error', 'Failed to load gym data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.phone) {
      Alert.alert('Error', 'Please fill required fields');
      return;
    }

    setSubmitting(true);
    try {
      if (gymId) {
        await api.put(GYM_ENDPOINTS.UPDATE(gymId), formData);
        Alert.alert('Success', 'Gym updated!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
      } else {
        await api.post('/gym/gyms/create', formData);
        Alert.alert('Success', 'Gym created!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
      }
    } catch (error) {
      console.error('[v0] Error saving gym:', error);
      Alert.alert('Error', 'Failed to save gym');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
      <PremiumHeader title={gymId ? 'Edit Gym' : 'Create Gym'} />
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
              label="Gym Name *"
              placeholder="Enter gym name"
              value={formData.name}
              onChangeText={(value) => setFormData({ ...formData, name: value })}
              editable={!submitting}
            />

            <PremiumInput
              label="Gym Code"
              placeholder="Unique gym code"
              value={formData.gymCode}
              onChangeText={(value) => setFormData({ ...formData, gymCode: value })}
              editable={!submitting}
            />

            <PremiumInput
              label="Email"
              placeholder="gym@example.com"
              value={formData.email}
              onChangeText={(value) => setFormData({ ...formData, email: value })}
              editable={!submitting}
            />

            <PremiumInput
              label="Phone *"
              placeholder="Contact number"
              value={formData.phone}
              onChangeText={(value) => setFormData({ ...formData, phone: value })}
              editable={!submitting}
            />

            <PremiumInput
              label="Address"
              placeholder="Street address"
              value={formData.address}
              onChangeText={(value) => setFormData({ ...formData, address: value })}
              editable={!submitting}
            />

            <View style={{ flexDirection: 'row', gap: spacing.gap.base }}>
              <View style={{ flex: 1 }}>
                <PremiumInput
                  label="City"
                  placeholder="City"
                  value={formData.city}
                  onChangeText={(value) => setFormData({ ...formData, city: value })}
                  editable={!submitting}
                />
              </View>
              <View style={{ flex: 1 }}>
                <PremiumInput
                  label="State"
                  placeholder="State"
                  value={formData.state}
                  onChangeText={(value) => setFormData({ ...formData, state: value })}
                  editable={!submitting}
                />
              </View>
            </View>

            <PremiumInput
              label="Pincode"
              placeholder="Postal code"
              value={formData.pincode}
              onChangeText={(value) => setFormData({ ...formData, pincode: value })}
              editable={!submitting}
            />

            <View style={{ flexDirection: 'row', gap: spacing.gap.base }}>
              <View style={{ flex: 1 }}>
                <PremiumInput
                  label="Opening Time"
                  placeholder="06:00"
                  value={formData.openingTime}
                  onChangeText={(value) => setFormData({ ...formData, openingTime: value })}
                  editable={!submitting}
                />
              </View>
              <View style={{ flex: 1 }}>
                <PremiumInput
                  label="Closing Time"
                  placeholder="22:00"
                  value={formData.closingTime}
                  onChangeText={(value) => setFormData({ ...formData, closingTime: value })}
                  editable={!submitting}
                />
              </View>
            </View>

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

            {/* Buttons */}
            <View style={{ gap: spacing.gap.base, marginTop: spacing.margin.lg }}>
              <PremiumButton
                onPress={handleSubmit}
                title={gymId ? 'Update Gym' : 'Create Gym'}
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

export default CreateGymScreen;
