import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeContext';
import api from '../../api/api';
import { Gym } from '../../types';
import { PremiumInput, PremiumButton, PremiumCard } from '../../components';
import { spacing, typography } from '../../theme';

const SignupScreen = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [gyms, setGyms] = useState<Gym[]>([]);
  const [currentUserRole, setCurrentUserRole] = useState<string>('');
  const [isSuperUser, setIsSuperUser] = useState<boolean>(false);
  const [selectedRole, setSelectedRole] = useState('MEMBER');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    gym: '',
  });

  const roleAssignmentMap: Record<string, string[]> = {
    SUPER_USER: ['SUPER_USER', 'ADMIN', 'RECEPTIONIST', 'TRAINER', 'MEMBER'],
    ADMIN: ['RECEPTIONIST', 'TRAINER', 'MEMBER'],
    RECEPTIONIST: ['MEMBER', 'TRAINER'],
  };

  const getAvailableRoles = (): { label: string; value: string }[] => {
    const availableRoles = roleAssignmentMap[currentUserRole] || ['MEMBER'];
    return availableRoles.map(role => ({
      label: role,
      value: role,
    }));
  };

  useEffect(() => {
    const userRole = localStorage.getItem('userRole') || '';
    const gymIdStr = localStorage.getItem('gymId');

    setCurrentUserRole(userRole);
    setIsSuperUser(userRole === 'SUPER_USER');

    if (userRole !== 'SUPER_USER' && gymIdStr) {
      setFormData(prev => ({ ...prev, gym: gymIdStr }));
    }
  }, []);

  useEffect(() => {
    const fetchGyms = async () => {
      try {
        const response = await api.get('/gym/gyms/active');
        setGyms(response.data);
      } catch (error) {
        console.error('[v0] Error fetching gyms:', error);
      }
    };

    fetchGyms();
  }, []);

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSignup = async () => {
    if (!formData.username || !formData.email || !formData.password || !formData.firstName || !formData.lastName || !formData.phone || !selectedRole) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    try {
      const requestData: any = {
        username: formData.username,
        email: formData.email,
        passwordHash: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        role: selectedRole,
      };

      if (formData.gym) {
        requestData.gym = parseInt(formData.gym);
      }

      const response = await api.post('/gym/auth/register', requestData);

      Alert.alert('Success', 'Registration successful! Please login.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (error: any) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      Alert.alert('Error', message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: themeColors.background,
      }}
      edges={['top', 'left', 'right']}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: spacing.padding.base,
            paddingVertical: spacing.padding.lg,
          }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={{ marginBottom: spacing.margin.xl, alignItems: 'center' }}>
            <Text
              style={{
                ...typography.h1,
                color: themeColors.text,
                marginBottom: spacing.margin.base,
              }}
            >
              Create Account
            </Text>
            <Text
              style={{
                ...typography.body,
                color: themeColors.textSecondary,
                textAlign: 'center',
              }}
            >
              Join the gym management platform
            </Text>
          </View>

          {/* Form */}
          <View style={{ gap: spacing.gap.lg, marginBottom: spacing.margin.xl }}>
            {/* Name Fields */}
            <View style={{ gap: spacing.gap.base }}>
              <Text style={{ ...typography.bodySmallEmphasized, color: themeColors.text }}>
                Name
              </Text>
              <View style={{ flexDirection: 'row', gap: spacing.gap.base }}>
                <View style={{ flex: 1 }}>
                  <PremiumInput
                    placeholder="First Name"
                    value={formData.firstName}
                    onChangeText={(value) => handleChange('firstName', value)}
                    editable={!isLoading}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <PremiumInput
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChangeText={(value) => handleChange('lastName', value)}
                    editable={!isLoading}
                  />
                </View>
              </View>
            </View>

            <PremiumInput
              label="Username"
              placeholder="Choose a username"
              value={formData.username}
              onChangeText={(value) => handleChange('username', value)}
              autoCapitalize="none"
              editable={!isLoading}
            />

            <PremiumInput
              label="Email"
              placeholder="Enter your email"
              value={formData.email}
              onChangeText={(value) => handleChange('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!isLoading}
            />

            <PremiumInput
              label="Phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChangeText={(value) => handleChange('phone', value)}
              keyboardType="phone-pad"
              editable={!isLoading}
            />

            {/* Role Selection */}
            <View>
              <Text
                style={{
                  ...typography.bodySmallEmphasized,
                  color: themeColors.text,
                  marginBottom: spacing.margin.sm,
                }}
              >
                Role
              </Text>
              <PremiumCard variant="elevated">
                <Picker
                  selectedValue={selectedRole}
                  onValueChange={(value) => setSelectedRole(value)}
                  style={{
                    color: themeColors.text,
                  }}
                >
                  {getAvailableRoles().map((role) => (
                    <Picker.Item key={role.value} label={role.label} value={role.value} />
                  ))}
                </Picker>
              </PremiumCard>
            </View>

            <PremiumInput
              label="Password"
              placeholder="Create a password"
              value={formData.password}
              onChangeText={(value) => handleChange('password', value)}
              secureTextEntry
              editable={!isLoading}
            />

            <PremiumInput
              label="Confirm Password"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChangeText={(value) => handleChange('confirmPassword', value)}
              secureTextEntry
              editable={!isLoading}
            />

            {/* Gym Selection (SUPER_USER only) */}
            {isSuperUser && (
              <View>
                <Text
                  style={{
                    ...typography.bodySmallEmphasized,
                    color: themeColors.text,
                    marginBottom: spacing.margin.sm,
                  }}
                >
                  Gym (Optional)
                </Text>
                <PremiumCard variant="elevated">
                  <Picker
                    selectedValue={formData.gym}
                    onValueChange={(value) => handleChange('gym', value)}
                    style={{
                      color: themeColors.text,
                    }}
                  >
                    <Picker.Item label="Select a gym (optional)" value="" />
                    {gyms.map((gym) => (
                      <Picker.Item key={gym.id} label={gym.name} value={gym.id.toString()} />
                    ))}
                  </Picker>
                </PremiumCard>
              </View>
            )}

            <PremiumButton
              onPress={handleSignup}
              title="Create Account"
              variant="primary"
              size="lg"
              loading={isLoading}
              fullWidth
              disabled={isLoading}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignupScreen;
