import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';
import { AppInput } from '@/components/AppInput';
import { PasswordStrengthIndicator } from '@/components/PasswordStrengthIndicator';
import { ArrowLeft, Eye, EyeOff, User, Mail } from 'lucide-react-native';

export default function SignUpScreen() {
  const router = useRouter();
  const [fullName, setFullName]               = useState('');
  const [email, setEmail]                     = useState('');
  const [password, setPassword]               = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword]       = useState(false);
  const [showConfirm, setShowConfirm]         = useState(false);
  const [agreeToTerms, setAgreeToTerms]       = useState(false);
  const [errors, setErrors]                   = useState<Record<string, string>>({});
  const [loading, setLoading]                 = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!fullName.trim())              e.fullName = 'Full name is required';
    if (!email.includes('@'))          e.email = 'Enter a valid email address';
    if (password.length < 6)           e.password = 'At least 6 characters required';
    if (password !== confirmPassword)  e.confirmPassword = 'Passwords do not match';
    if (!agreeToTerms)                 e.terms = 'You must agree to the terms';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSignUp = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/(auth)/otp');
    }, 800);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={wp(5.5)} color={colors.gray700} />
        </TouchableOpacity>
        <View style={styles.stepRow}>
          <View style={styles.stepDot} />
          <View style={[styles.stepDot, styles.stepDotInactive]} />
        </View>
        <Text style={styles.stepLabel}>Step 1 of 2</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Create Account</Text>
          <Text style={styles.heroSub}>Join thousands of users managing documents smarter</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <AppInput
            label="Full Name"
            placeholder="John Doe"
            value={fullName}
            onChangeText={setFullName}
            error={errors.fullName}
            icon={<User size={wp(4.5)} color={colors.gray400} />}
          />

          <AppInput
            label="Email Address"
            placeholder="john@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
            icon={<Mail size={wp(4.5)} color={colors.gray400} />}
          />

          <View>
            <AppInput
              label="Password"
              placeholder="Create a strong password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              error={errors.password}
              icon={
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  {showPassword
                    ? <Eye size={wp(4.5)} color={colors.gray400} />
                    : <EyeOff size={wp(4.5)} color={colors.gray400} />}
                </TouchableOpacity>
              }
            />
            {password.length > 0 && <PasswordStrengthIndicator password={password} />}
          </View>

          <AppInput
            label="Confirm Password"
            placeholder="Repeat your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirm}
            error={errors.confirmPassword}
            icon={
              <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                {showConfirm
                  ? <Eye size={wp(4.5)} color={colors.gray400} />
                  : <EyeOff size={wp(4.5)} color={colors.gray400} />}
              </TouchableOpacity>
            }
          />
        </View>

        {/* Terms */}
        <TouchableOpacity
          style={styles.termsRow}
          onPress={() => setAgreeToTerms(!agreeToTerms)}
        >
          <View style={[styles.checkbox, agreeToTerms && styles.checkboxActive]}>
            {agreeToTerms && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.termsText}>
            I agree to the{' '}
            <Text style={styles.termsLink}>Terms of Service</Text>
            {' '}and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </TouchableOpacity>
        {errors.terms && <Text style={styles.errorText}>{errors.terms}</Text>}

        {/* CTA */}
        <AppButton
          title={loading ? 'Creating account…' : 'Create Account'}
          onPress={handleSignUp}
          size="lg"
          style={styles.signUpBtn}
        />

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <View style={[styles.socialIconCircle, { backgroundColor: '#FEF2F2' }]}>
              <Text style={[styles.socialIconText, { color: '#EA4335' }]}>G</Text>
            </View>
            <Text style={styles.socialBtnText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <View style={[styles.socialIconCircle, { backgroundColor: '#F3F4F6' }]}>
              <Text style={[styles.socialIconText, { color: '#1C1C1E' }]}>⌘</Text>
            </View>
            <Text style={styles.socialBtnText}>Apple</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
            <Text style={styles.footerLink}> Log in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.5),
    gap: wp(3),
  },
  backBtn: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepRow: {
    flex: 1,
    flexDirection: 'row',
    gap: wp(1.5),
    alignItems: 'center',
  },
  stepDot: {
    flex: 1,
    height: hp(0.6),
    borderRadius: hp(0.3),
    backgroundColor: colors.primary,
  },
  stepDotInactive: {
    backgroundColor: colors.gray200,
  },
  stepLabel: {
    fontSize: wp(3.2),
    color: colors.gray500,
    fontWeight: '600',
  },

  scroll: { flex: 1 },
  content: {
    paddingHorizontal: wp(6),
    paddingBottom: hp(5),
  },

  /* Hero */
  hero: {
    paddingVertical: hp(2.5),
    gap: hp(0.8),
  },
  heroTitle: {
    fontSize: wp(7),
    fontWeight: '800',
    color: colors.gray900,
    letterSpacing: -0.5,
  },
  heroSub: {
    fontSize: wp(3.8),
    color: colors.gray500,
  },

  /* Form */
  form: {
    gap: hp(0.5),
    marginBottom: hp(1),
  },

  /* Terms */
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: wp(3),
    marginVertical: hp(2),
  },
  checkbox: {
    width: wp(5.5),
    height: wp(5.5),
    borderWidth: 2,
    borderColor: colors.gray300,
    borderRadius: wp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(0.3),
  },
  checkboxActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkmark: {
    color: colors.white,
    fontSize: wp(3),
    fontWeight: '700',
  },
  termsText: {
    flex: 1,
    fontSize: wp(3.5),
    color: colors.gray600,
    lineHeight: hp(2.8),
  },
  termsLink: {
    color: colors.primary,
    fontWeight: '600',
  },
  errorText: {
    fontSize: wp(3),
    color: colors.error,
    marginTop: -hp(1),
    marginBottom: hp(1),
  },

  /* Buttons */
  signUpBtn: { marginTop: hp(1) },

  /* Divider */
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp(3),
    gap: wp(3),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.gray100,
  },
  dividerText: {
    fontSize: wp(3.2),
    color: colors.gray400,
    fontWeight: '500',
  },

  /* Social */
  socialRow: {
    flexDirection: 'row',
    gap: wp(3),
    marginBottom: hp(3),
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(2.5),
    paddingVertical: hp(1.8),
    borderRadius: wp(3),
    borderWidth: 1.5,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  socialIconCircle: {
    width: wp(7),
    height: wp(7),
    borderRadius: wp(3.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialIconText: {
    fontSize: wp(4),
    fontWeight: '800',
  },
  socialBtnText: {
    fontSize: wp(3.5),
    fontWeight: '600',
    color: colors.gray700,
  },

  /* Footer */
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: wp(3.5),
    color: colors.gray500,
  },
  footerLink: {
    fontSize: wp(3.5),
    color: colors.primary,
    fontWeight: '700',
  },
});
