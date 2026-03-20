import React, { useState } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  TouchableOpacity,
  Icon,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../theme/ThemeContext';
import { PremiumInput, PremiumButton } from '../../components';
import { spacing, typography, flexCenter, createScreenContainer } from '../../theme';

const LoginScreen = () => {
  const navigation = useNavigation<any>();
  const { login, isLoading, error, clearError } = useAuth();
  const { colors: themeColors, isDark } = useTheme();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please enter username and password');
      return;
    }

    clearError();
    try {
      await login({ username, password });
    } catch (err) {
      // Error is handled by context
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
            justifyContent: 'center',
            paddingHorizontal: spacing.padding.base,
            paddingVertical: spacing.padding.lg,
          }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={{ marginBottom: spacing.margin.xxxl, alignItems: 'center' }}>
            <Text
              style={{
                ...typography.h1,
                color: themeColors.text,
                marginBottom: spacing.margin.base,
              }}
            >
              Gym CRM
            </Text>
            <Text
              style={{
                ...typography.body,
                color: themeColors.textSecondary,
                textAlign: 'center',
              }}
            >
              Sign in to your account
            </Text>
          </View>

          {/* Error Message */}
          {error && (
            <View
              style={{
                backgroundColor: themeColors.danger,
                opacity: 0.1,
                borderWidth: 1,
                borderColor: themeColors.danger,
                borderRadius: spacing.radius.lg,
                padding: spacing.padding.base,
                marginBottom: spacing.margin.lg,
              }}
            >
              <Text
                style={{
                  ...typography.bodySmall,
                  color: themeColors.danger,
                }}
              >
                {error}
              </Text>
            </View>
          )}

          {/* Form */}
          <View style={{ gap: spacing.gap.lg, marginBottom: spacing.margin.xl }}>
            <PremiumInput
              label="Username"
              placeholder="Enter your username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              editable={!isLoading}
            />

            <PremiumInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              editable={!isLoading}
              rightIcon={
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Text
                    style={{
                      ...typography.bodySmallEmphasized,
                      color: themeColors.primary,
                    }}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              }
            />

            <PremiumButton
              onPress={handleLogin}
              title="Sign In"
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

export default LoginScreen;

