import React, { useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeContext';
import { PremiumInput, PremiumButton, PremiumHeader } from '../../components';
import { spacing } from '../../theme';
import api from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import { TRAINER_ENDPOINTS } from '../../utils/constants';

const CreateTrainerScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { colors: themeColors } = useTheme();
  const { user } = useAuth();
  const { trainer } = route.params || {};

  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: trainer?.firstName || '',
    lastName: trainer?.lastName || '',
    email: trainer?.email || '',
    phone: trainer?.phone || '',
    specialization: trainer?.specialization || '',
    experienceYears: trainer?.experienceYears?.toString() || '',
    hourlyRate: trainer?.hourlyRate?.toString() || '',
    bio: trainer?.bio || '',
  });

  const handleSubmit = async () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    setSubmitting(true);
    try {
      if (trainer) {
        await api.put(TRAINER_ENDPOINTS.UPDATE(trainer.id), formData);
        Alert.alert('Success', 'Trainer updated!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
      } else {
        await api.post(TRAINER_ENDPOINTS.CREATE, formData);
        Alert.alert('Success', 'Trainer created!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
      }
    } catch (error) {
      console.error('[v0] Error saving trainer:', error);
      Alert.alert('Error', 'Failed to save trainer');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.background }}>
      <PremiumHeader title={trainer ? 'Edit Trainer' : 'Create Trainer'} />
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
            <View style={{ flexDirection: 'row', gap: spacing.gap.base }}>
              <View style={{ flex: 1 }}>
                <PremiumInput
                  label="First Name *"
                  placeholder="First name"
                  value={formData.firstName}
                  onChangeText={(value) => setFormData({ ...formData, firstName: value })}
                  editable={!submitting}
                />
              </View>
              <View style={{ flex: 1 }}>
                <PremiumInput
                  label="Last Name *"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChangeText={(value) => setFormData({ ...formData, lastName: value })}
                  editable={!submitting}
                />
              </View>
            </View>

            <PremiumInput
              label="Email *"
              placeholder="trainer@example.com"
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
              label="Specialization"
              placeholder="e.g. Strength Training"
              value={formData.specialization}
              onChangeText={(value) => setFormData({ ...formData, specialization: value })}
              editable={!submitting}
            />

            <View style={{ flexDirection: 'row', gap: spacing.gap.base }}>
              <View style={{ flex: 1 }}>
                <PremiumInput
                  label="Experience (Years)"
                  placeholder="0"
                  value={formData.experienceYears}
                  onChangeText={(value) => setFormData({ ...formData, experienceYears: value })}
                  editable={!submitting}
                  keyboardType="numeric"
                />
              </View>
              <View style={{ flex: 1 }}>
                <PremiumInput
                  label="Hourly Rate (₹)"
                  placeholder="500"
                  value={formData.hourlyRate}
                  onChangeText={(value) => setFormData({ ...formData, hourlyRate: value })}
                  editable={!submitting}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <PremiumInput
              label="Bio"
              placeholder="About this trainer"
              value={formData.bio}
              onChangeText={(value) => setFormData({ ...formData, bio: value })}
              editable={!submitting}
              multiline
              numberOfLines={4}
            />

            <View style={{ gap: spacing.gap.base, marginTop: spacing.margin.lg }}>
              <PremiumButton
                onPress={handleSubmit}
                title={trainer ? 'Update Trainer' : 'Create Trainer'}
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

export default CreateTrainerScreen;
