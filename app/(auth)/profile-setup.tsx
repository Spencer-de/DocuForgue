import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';
import { AppInput } from '@/components/AppInput';
import { AvatarCircle } from '@/components/AvatarCircle';
import { Camera, CheckCircle, XCircle, Loader } from 'lucide-react-native';

const roles = [
  { label: 'Student',        emoji: '🎓' },
  { label: 'Professional',   emoji: '💼' },
  { label: 'Developer',      emoji: '💻' },
  { label: 'Designer',       emoji: '🎨' },
  { label: 'Business Owner', emoji: '🏢' },
  { label: 'Other',          emoji: '✨' },
];

const formats = [
  { label: 'PDF',  color: '#EF4444', bg: '#FEF2F2' },
  { label: 'DOCX', color: '#2563EB', bg: '#EFF6FF' },
  { label: 'XLSX', color: '#16A34A', bg: '#F0FDF4' },
  { label: 'PPTX', color: '#F97316', bg: '#FFF7ED' },
  { label: 'TXT',  color: '#6B7280', bg: '#F9FAFB' },
];

export default function ProfileSetupScreen() {
  const router = useRouter();
  const [username, setUsername]         = useState('');
  const [selectedRole, setSelectedRole] = useState('Professional');
  const [selectedFormat, setSelectedFormat] = useState('PDF');
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [checking, setChecking]         = useState(false);
  const [loading, setLoading]           = useState(false);

  const checkUsername = async (text: string) => {
    setUsername(text);
    if (!text.trim()) { setUsernameAvailable(null); return; }
    setChecking(true);
    await new Promise((r) => setTimeout(r, 800));
    setUsernameAvailable(Math.random() > 0.3);
    setChecking(false);
  };

  const handleComplete = () => {
    if (!username.trim()) { Alert.alert('Missing', 'Please enter a username'); return; }
    if (usernameAvailable === false) { Alert.alert('Taken', 'Please choose a different username'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)');
    }, 800);
  };

  const initials = username.trim()
    ? username.trim().charAt(0).toUpperCase()
    : 'U';

  const usernameIcon = checking ? (
    <Loader size={wp(4.5)} color={colors.gray400} />
  ) : usernameAvailable === true ? (
    <CheckCircle size={wp(4.5)} color="#16A34A" />
  ) : usernameAvailable === false ? (
    <XCircle size={wp(4.5)} color={colors.error} />
  ) : null;

  const usernameHelper = checking
    ? 'Checking availability…'
    : usernameAvailable === true
    ? 'Username is available!'
    : usernameAvailable === false
    ? 'Username is already taken'
    : '';

  return (
    <SafeAreaView style={styles.container}>
      {/* Progress Header */}
      <View style={styles.progressHeader}>
        <View style={styles.stepBar}>
          <View style={styles.stepFilled} />
          <View style={styles.stepFilled} />
        </View>
        <Text style={styles.stepText}>Step 2 of 2 — Almost there!</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Set up your profile</Text>
          <Text style={styles.heroSub}>This helps us personalise your experience</Text>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrap}>
            <AvatarCircle size="lg" initials={initials} />
            <TouchableOpacity style={styles.cameraBtn}>
              <Camera size={wp(4)} color={colors.white} />
            </TouchableOpacity>
          </View>
          <Text style={styles.avatarHint}>Tap to add a photo</Text>
        </View>

        {/* Username */}
        <AppInput
          label="Username"
          placeholder="@yourhandle"
          value={username}
          onChangeText={checkUsername}
          autoCapitalize="none"
          icon={usernameIcon}
          helperText={usernameHelper}
        />

        {/* Role */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>What best describes you?</Text>
          <View style={styles.rolesGrid}>
            {roles.map((role) => {
              const active = selectedRole === role.label;
              return (
                <TouchableOpacity
                  key={role.label}
                  style={[styles.roleCard, active && styles.roleCardActive]}
                  onPress={() => setSelectedRole(role.label)}
                >
                  <Text style={styles.roleEmoji}>{role.emoji}</Text>
                  <Text style={[styles.roleLabel, active && styles.roleLabelActive]}>
                    {role.label}
                  </Text>
                  {active && (
                    <View style={styles.roleCheck}>
                      <CheckCircle size={wp(3.5)} color={colors.primary} />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Format */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Preferred export format</Text>
          <View style={styles.formatsRow}>
            {formats.map((f) => {
              const active = selectedFormat === f.label;
              return (
                <TouchableOpacity
                  key={f.label}
                  style={[
                    styles.formatPill,
                    active
                      ? { backgroundColor: f.bg, borderColor: f.color }
                      : { backgroundColor: colors.gray50, borderColor: colors.gray200 },
                  ]}
                  onPress={() => setSelectedFormat(f.label)}
                >
                  <Text style={[styles.formatPillText, { color: active ? f.color : colors.gray500 }]}>
                    {f.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <AppButton
          title={loading ? 'Setting up…' : 'Complete Profile'}
          onPress={handleComplete}
          size="lg"
          style={styles.completeBtn}
        />
        <TouchableOpacity style={styles.skipBtn} onPress={() => router.replace('/(tabs)')}>
          <Text style={styles.skipText}>Skip for now</Text>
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

  /* Progress Header */
  progressHeader: {
    paddingHorizontal: wp(6),
    paddingVertical: hp(2),
    gap: hp(1),
  },
  stepBar: {
    flexDirection: 'row',
    gap: wp(2),
  },
  stepFilled: {
    flex: 1,
    height: hp(0.7),
    borderRadius: hp(0.35),
    backgroundColor: colors.primary,
  },
  stepText: {
    fontSize: wp(3.2),
    color: colors.gray500,
    fontWeight: '600',
  },

  scroll: { flex: 1 },
  content: {
    paddingHorizontal: wp(6),
    paddingBottom: hp(3),
  },

  /* Hero */
  hero: {
    paddingVertical: hp(1.5),
    gap: hp(0.5),
    marginBottom: hp(1),
  },
  heroTitle: {
    fontSize: wp(6.5),
    fontWeight: '800',
    color: colors.gray900,
    letterSpacing: -0.3,
  },
  heroSub: {
    fontSize: wp(3.8),
    color: colors.gray500,
  },

  /* Avatar */
  avatarSection: {
    alignItems: 'center',
    marginBottom: hp(3),
    gap: hp(1),
  },
  avatarWrap: {
    position: 'relative',
  },
  cameraBtn: {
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
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  avatarHint: {
    fontSize: wp(3.3),
    color: colors.gray400,
    fontWeight: '500',
  },

  /* Sections */
  section: {
    marginTop: hp(3),
    gap: hp(1.5),
  },
  sectionLabel: {
    fontSize: wp(3.8),
    fontWeight: '700',
    color: colors.gray900,
  },

  /* Roles Grid */
  rolesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp(2.5),
  },
  roleCard: {
    width: (wp(100) - wp(12) - wp(2.5)) / 2,
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    borderRadius: wp(3),
    borderWidth: 1.5,
    borderColor: colors.gray200,
    backgroundColor: colors.gray50,
    gap: hp(0.6),
    position: 'relative',
  },
  roleCardActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  roleEmoji: {
    fontSize: wp(6),
  },
  roleLabel: {
    fontSize: wp(3.5),
    fontWeight: '600',
    color: colors.gray700,
  },
  roleLabelActive: {
    color: colors.primary,
  },
  roleCheck: {
    position: 'absolute',
    top: hp(1),
    right: wp(2.5),
  },

  /* Formats */
  formatsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp(2.5),
  },
  formatPill: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.3),
    borderRadius: wp(5),
    borderWidth: 1.5,
  },
  formatPillText: {
    fontSize: wp(3.3),
    fontWeight: '700',
    letterSpacing: 0.4,
  },

  /* Footer */
  footer: {
    paddingHorizontal: wp(6),
    paddingVertical: hp(2.5),
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
    gap: hp(1.2),
  },
  completeBtn: { width: '100%' },
  skipBtn: {
    alignItems: 'center',
    paddingVertical: hp(1),
  },
  skipText: {
    fontSize: wp(3.5),
    color: colors.gray400,
    fontWeight: '500',
  },
});
