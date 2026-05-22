import React, { useState, useRef, useEffect } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';
import { ArrowLeft, ShieldCheck, Mail } from 'lucide-react-native';

const TOTAL_TIME = 60;

export default function OTPScreen() {
  const router = useRouter();
  const [otp, setOtp]         = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const email = 'john@example.com';

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) { setCanResend(true); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    if (value.length > 1) {
      const digits = value.split('');
      const next = [...otp];
      digits.forEach((d, i) => { if (index + i < 6) next[index + i] = d; });
      setOtp(next);
      const jumpTo = Math.min(index + digits.length, 5);
      inputRefs.current[jumpTo]?.focus();
    } else {
      const next = [...otp];
      next[index] = value;
      setOtp(next);
      if (value && index < 5) inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length !== 6) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/(auth)/profile-setup');
    }, 800);
  };

  const handleResend = () => {
    setTimeLeft(TOTAL_TIME);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const filled = otp.join('').length;
  const progress = timeLeft / TOTAL_TIME;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={wp(5.5)} color={colors.gray700} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Illustration */}
        <View style={styles.iconArea}>
          <View style={styles.iconRing}>
            <ShieldCheck size={wp(12)} color={colors.primary} />
          </View>
          <View style={styles.mailBadge}>
            <Mail size={wp(4)} color={colors.white} />
          </View>
        </View>

        {/* Text */}
        <Text style={styles.title}>Check your email</Text>
        <Text style={styles.subtitle}>
          We sent a 6-digit verification code to
        </Text>
        <View style={styles.emailPill}>
          <Mail size={wp(3.5)} color={colors.primary} />
          <Text style={styles.emailText}>{email}</Text>
        </View>

        {/* OTP Inputs */}
        <View style={styles.otpRow}>
          {otp.map((digit, i) => (
            <TextInput
              key={i}
              ref={(r) => { inputRefs.current[i] = r; }}
              style={[
                styles.otpBox,
                digit && styles.otpBoxFilled,
                i === filled && filled < 6 && styles.otpBoxFocused,
              ]}
              value={digit}
              onChangeText={(v) => handleOtpChange(i, v)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(i, nativeEvent.key)}
              keyboardType="number-pad"
              maxLength={1}
              placeholder="·"
              placeholderTextColor={colors.gray300}
              textContentType="oneTimeCode"
              selectTextOnFocus
            />
          ))}
        </View>

        {/* Progress Bar Timer */}
        <View style={styles.timerWrap}>
          <View style={styles.timerTrack}>
            <View style={[styles.timerFill, { width: `${progress * 100}%` as any }]} />
          </View>
          <Text style={styles.timerText}>
            {canResend ? 'Code expired' : `Expires in ${timeLeft}s`}
          </Text>
        </View>

        {/* Verify Button */}
        <AppButton
          title={loading ? 'Verifying…' : 'Verify Code'}
          onPress={handleVerify}
          size="lg"
          disabled={filled < 6}
          style={styles.verifyBtn}
        />

        {/* Resend */}
        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Didn't receive it?</Text>
          <TouchableOpacity onPress={handleResend} disabled={!canResend}>
            <Text style={[styles.resendLink, !canResend && styles.resendDisabled]}>
              {' '}Resend code
            </Text>
          </TouchableOpacity>
        </View>

        {/* Change email */}
        <TouchableOpacity style={styles.changeEmailBtn} onPress={() => router.back()}>
          <Text style={styles.changeEmailText}>Use a different email</Text>
        </TouchableOpacity>
      </View>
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

  /* Content */
  content: {
    flex: 1,
    paddingHorizontal: wp(6),
    paddingTop: hp(2),
    alignItems: 'center',
  },

  /* Icon */
  iconArea: {
    position: 'relative',
    marginBottom: hp(3.5),
  },
  iconRing: {
    width: wp(28),
    height: wp(28),
    borderRadius: wp(14),
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: colors.primary + '30',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  mailBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: wp(9),
    height: wp(9),
    borderRadius: wp(4.5),
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: colors.white,
  },

  /* Text */
  title: {
    fontSize: wp(6.5),
    fontWeight: '800',
    color: colors.gray900,
    letterSpacing: -0.3,
    marginBottom: hp(1),
  },
  subtitle: {
    fontSize: wp(3.8),
    color: colors.gray500,
    textAlign: 'center',
    marginBottom: hp(1.5),
  },
  emailPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    backgroundColor: colors.primaryLight,
    borderRadius: wp(5),
    marginBottom: hp(4),
  },
  emailText: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: colors.primary,
  },

  /* OTP */
  otpRow: {
    flexDirection: 'row',
    gap: wp(2.5),
    marginBottom: hp(2.5),
    width: '100%',
  },
  otpBox: {
    flex: 1,
    height: hp(8),
    borderWidth: 2,
    borderColor: colors.gray200,
    borderRadius: wp(3),
    fontSize: wp(7),
    fontWeight: '700',
    textAlign: 'center',
    color: colors.gray900,
    backgroundColor: colors.gray50,
  },
  otpBoxFilled: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
    color: colors.primary,
  },
  otpBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 2.5,
    backgroundColor: colors.white,
  },

  /* Timer */
  timerWrap: {
    width: '100%',
    gap: hp(1),
    marginBottom: hp(2.5),
  },
  timerTrack: {
    height: hp(0.7),
    backgroundColor: colors.gray100,
    borderRadius: hp(0.35),
    overflow: 'hidden',
  },
  timerFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: hp(0.35),
  },
  timerText: {
    fontSize: wp(3.2),
    color: colors.gray500,
    textAlign: 'right',
    fontWeight: '500',
  },

  /* Verify */
  verifyBtn: { width: '100%', marginBottom: hp(2.5) },

  /* Resend */
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  resendText: {
    fontSize: wp(3.5),
    color: colors.gray500,
  },
  resendLink: {
    fontSize: wp(3.5),
    color: colors.primary,
    fontWeight: '700',
  },
  resendDisabled: {
    color: colors.gray300,
  },

  /* Change email */
  changeEmailBtn: {
    paddingVertical: hp(1),
  },
  changeEmailText: {
    fontSize: wp(3.5),
    color: colors.gray400,
    textDecorationLine: 'underline',
  },
});
