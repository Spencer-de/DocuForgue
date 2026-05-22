import React from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useSettingsStore } from '@/store/settingsStore';
import { colors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';
import { ArrowLeft, Sun, Moon } from 'lucide-react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const {
    theme,
    defaultExportFormat,
    notificationsEnabled,
    setTheme,
    setNotificationsEnabled,
  } = useSettingsStore();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.gray900} />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Theme</Text>
            <View style={styles.themeButtons}>
              {(['light', 'dark', 'system'] as const).map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.themeButton, theme === t && styles.themeButtonActive]}
                  onPress={() => setTheme(t)}
                >
                  <Text style={styles.themeButtonText}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Export</Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Default Format</Text>
            <Text style={styles.settingValue}>{defaultExportFormat}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Enable Notifications</Text>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.gray200, true: colors.primaryLight }}
              thumbColor={notificationsEnabled ? colors.primary : colors.gray400}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Storage</Text>
          <View style={styles.storageInfo}>
            <Text style={styles.storageLabel}>Used: 45.2 MB / 500 MB</Text>
            <View style={styles.storageBar}>
              <View style={[styles.storageFill, { width: '9%' }]} />
            </View>
            <AppButton
              title="Clear Cache"
              onPress={() => {}}
              variant="secondary"
              size="sm"
              style={styles.clearButton}
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>App Version</Text>
            <Text style={styles.settingValue}>1.0.0</Text>
          </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(6),
    paddingVertical: hp(3),
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    gap: wp(4),
  },
  title: {
    flex: 1,
    fontSize: wp(5),
    fontWeight: '700',
    color: colors.gray900,
  },
  content: {
    paddingHorizontal: wp(6),
    paddingVertical: hp(3),
  },
  section: {
    marginBottom: hp(4),
  },
  sectionTitle: {
    fontSize: wp(3.5),
    fontWeight: '600',
    color: colors.gray900,
    marginBottom: hp(2),
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp(2),
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  settingLabel: {
    fontSize: wp(3.5),
    fontWeight: '500',
    color: colors.gray900,
  },
  settingValue: {
    fontSize: wp(3.5),
    color: colors.gray600,
  },
  themeButtons: {
    flexDirection: 'row',
    gap: wp(2),
  },
  themeButton: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: wp(1.5),
    backgroundColor: colors.white,
  },
  themeButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  themeButtonText: {
    fontSize: wp(3),
    fontWeight: '600',
    color: colors.gray700,
  },
  storageInfo: {
    gap: hp(2),
  },
  storageLabel: {
    fontSize: wp(3.5),
    fontWeight: '500',
    color: colors.gray900,
  },
  storageBar: {
    height: hp(1),
    backgroundColor: colors.gray200,
    borderRadius: wp(1),
    overflow: 'hidden',
  },
  storageFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  clearButton: {
    alignSelf: 'flex-start',
  },
});
