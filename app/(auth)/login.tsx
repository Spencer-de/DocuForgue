import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';
import { AppInput } from '@/components/AppInput';
import { ArrowLeft, Eye, EyeOff, Mail } from 'lucide-react-native';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail]             = useState('');
  const [password, setPassword]       = useState('');
  const [rememberMe, setRememberMe]   = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors]           = useState<Record<string, string>>({});
  const [loading, setLoading]         = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email.includes('@')) e.email = 'Enter a valid email address';
    if (!password)            e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)');
    }, 800);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={wp(5.5)} color={colors.gray700} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Welcome back 👋</Text>
          <Text style={styles.heroSub}>Sign in to your DocuForge account</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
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

          <AppInput
            label="Password"
            placeholder="Enter your password"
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

          {/* Remember me + Forgot */}
          <View style={styles.rememberRow}>
            <TouchableOpacity
              style={styles.rememberMe}
              onPress={() => setRememberMe(!rememberMe)}
            >
              <View style={[styles.checkbox, rememberMe && styles.checkboxActive]}>
                {rememberMe && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.rememberLabel}>Remember me</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Login Button */}
        <AppButton
          title={loading ? 'Signing in…' : 'Log In'}
          onPress={handleLogin}
          size="lg"
          style={styles.loginBtn}
        />

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social Buttons */}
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
          <Text style={styles.footerText}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
            <Text style={styles.footerLink}> Sign up</Text>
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
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.5),
  },
  backBtn: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },

  scroll: { flex: 1 },
  content: {
    paddingHorizontal: wp(6),
    paddingBottom: hp(5),
  },

  /* Hero */
  hero: {
    paddingVertical: hp(3),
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

  /* Remember Row */
  rememberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp(1),
  },
  rememberMe: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2.5),
  },
  checkbox: {
    width: wp(5.5),
    height: wp(5.5),
    borderWidth: 2,
    borderColor: colors.gray300,
    borderRadius: wp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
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
  rememberLabel: {
    fontSize: wp(3.5),
    color: colors.gray700,
    fontWeight: '500',
  },
  forgotText: {
    fontSize: wp(3.5),
    color: colors.primary,
    fontWeight: '600',
  },

  /* Buttons */
  loginBtn: {
    marginTop: hp(3),
  },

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
