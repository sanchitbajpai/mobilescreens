import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { Colors, Fonts, Spacing } from '@/constants/theme';

const LOGO_PLACEHOLDER = '🏥'; // Using emoji as placeholder for app logo

export default function SignInScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const styles = createStyles(theme);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          bounces={false}
        >
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>{LOGO_PLACEHOLDER}</Text>
            </View>
            <Text style={styles.logoLabel}>Osler</Text>
          </View>

          {/* Heading and Subheading */}
          <View style={styles.headingSection}>
            <Text style={styles.heading}>Welcome Back</Text>
            <Text style={styles.subheading}>Sign in to your account</Text>
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>✉️</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor={theme.textSecondary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor={theme.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Text style={styles.visibilityIcon}>
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotPasswordContainer}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <TouchableOpacity style={styles.signInButton} activeOpacity={0.8}>
            <Text style={styles.signInButtonText}>Sign In</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>Or continue with</Text>
            <View style={styles.divider} />
          </View>

          {/* Social Login Buttons */}
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.7}>
              <Text style={styles.socialIcon}>G</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.7}>
              <Text style={styles.socialIcon}>f</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.7}>
              <Text style={styles.socialIcon}>🍎</Text>
            </TouchableOpacity>
          </View>

          {/* Sign Up Link */}
          <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/sign-up')}>
              <Text style={styles.signUpLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

function createStyles(theme: typeof Colors.light) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    safeArea: {
      flex: 1,
      backgroundColor: theme.background,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: Spacing.four,
      paddingVertical: Spacing.five,
    },
    logoSection: {
      alignItems: 'center',
      marginBottom: Spacing.six,
      marginTop: Spacing.four,
    },
    logoContainer: {
      width: 80,
      height: 80,
      borderRadius: 20,
      backgroundColor: theme.backgroundElement,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: Spacing.three,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 5,
    },
    logoText: {
      fontSize: 40,
    },
    logoLabel: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.text,
      marginBottom: Spacing.one,
    },
    headingSection: {
      marginBottom: Spacing.five,
    },
    heading: {
      fontSize: 32,
      fontWeight: '700',
      color: theme.text,
      marginBottom: Spacing.two,
    },
    subheading: {
      fontSize: 16,
      color: theme.textSecondary,
      lineHeight: 24,
    },
    inputContainer: {
      marginBottom: Spacing.four,
    },
    inputLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.text,
      marginBottom: Spacing.two,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.backgroundElement,
      borderRadius: 12,
      paddingHorizontal: Spacing.three,
      height: 56,
      borderWidth: 1,
      borderColor: theme.backgroundSelected,
    },
    inputIcon: {
      fontSize: 20,
      marginRight: Spacing.two,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: theme.text,
      paddingVertical: Spacing.two,
    },
    visibilityIcon: {
      fontSize: 20,
      marginLeft: Spacing.two,
    },
    forgotPasswordContainer: {
      alignItems: 'flex-end',
      marginBottom: Spacing.four,
    },
    forgotPasswordText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#0066FF',
    },
    signInButton: {
      backgroundColor: '#0066FF',
      borderRadius: 12,
      paddingVertical: Spacing.three,
      paddingHorizontal: Spacing.four,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: Spacing.four,
      shadowColor: '#0066FF',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 12,
      elevation: 6,
    },
    signInButtonText: {
      fontSize: 16,
      fontWeight: '700',
      color: '#FFFFFF',
    },
    dividerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: Spacing.four,
    },
    divider: {
      flex: 1,
      height: 1,
      backgroundColor: theme.backgroundSelected,
    },
    dividerText: {
      fontSize: 14,
      color: theme.textSecondary,
      marginHorizontal: Spacing.three,
    },
    socialContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: Spacing.three,
      marginBottom: Spacing.five,
    },
    socialButton: {
      width: 60,
      height: 60,
      borderRadius: 12,
      backgroundColor: theme.backgroundElement,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.backgroundSelected,
    },
    socialIcon: {
      fontSize: 28,
      fontWeight: '700',
      color: theme.text,
    },
    signUpContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: Spacing.four,
    },
    signUpText: {
      fontSize: 14,
      color: theme.textSecondary,
    },
    signUpLink: {
      fontSize: 14,
      fontWeight: '700',
      color: '#0066FF',
    },
  });
}
