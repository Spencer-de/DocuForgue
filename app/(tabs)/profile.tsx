import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';
import { AvatarCircle } from '@/components/AvatarCircle';
import {
  Edit2,
  ChevronRight,
  Bell,
  Lock,
  Trash2,
  Link2,
  Settings,
  LogOut,
  ShieldCheck,
  FileText,
  RefreshCw,
  HardDrive,
} from 'lucide-react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => { logout(); router.replace('/(auth)/splash'); },
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert('Delete Account', 'This action is permanent and cannot be undone.', [
      { text: 'Cancel' },
      { text: 'Delete', style: 'destructive' },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header Banner */}
        <View style={styles.banner}>
          <View style={styles.avatarWrap}>
            <AvatarCircle size="lg" initials={user?.fullName?.[0] || 'U'} />
            <TouchableOpacity style={styles.editBtn}>
              <Edit2 size={wp(3.5)} color={colors.white} />
            </TouchableOpacity>
          </View>
          <Text style={styles.fullName}>{user?.fullName || 'Your Name'}</Text>
          <Text style={styles.username}>@{user?.username || 'username'}</Text>
          <View style={styles.badges}>
            <View style={styles.verifiedBadge}>
              <ShieldCheck size={wp(3.5)} color="#15803D" />
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
            <View style={styles.tierBadge}>
              <Text style={styles.tierText}>{user?.tier || 'Free'} Plan</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIconWrap}>
              <FileText size={wp(5)} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Files Created</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <View style={[styles.statIconWrap, { backgroundColor: '#F0FDF4' }]}>
              <RefreshCw size={wp(5)} color="#16A34A" />
            </View>
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statLabel}>Conversions</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <View style={[styles.statIconWrap, { backgroundColor: '#FFF7ED' }]}>
              <HardDrive size={wp(5)} color="#F97316" />
            </View>
            <Text style={styles.statValue}>45 MB</Text>
            <Text style={styles.statLabel}>Storage Used</Text>
          </View>
        </View>

        {/* Profile Settings */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>Profile</Text>
          <View style={styles.groupCard}>
            <SettingRow label="Full Name" value={user?.fullName || 'Your Name'} />
            <View style={styles.rowDivider} />
            <SettingRow label="Username" value={`@${user?.username || 'username'}`} />
            <View style={styles.rowDivider} />
            <SettingRow label="Email" value={user?.email || 'email@example.com'} />
          </View>
        </View>

        {/* Security */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>Security</Text>
          <View style={styles.groupCard}>
            <ActionRow icon={<Lock size={wp(4.5)} color={colors.primary} />} label="Change Password" />
            <View style={styles.rowDivider} />
            <ActionRow icon={<Link2 size={wp(4.5)} color={colors.primary} />} label="Connected Accounts" />
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>Preferences</Text>
          <View style={styles.groupCard}>
            <View style={styles.switchRow}>
              <View style={styles.switchLeft}>
                <View style={[styles.actionIconWrap, { backgroundColor: colors.primaryLight }]}>
                  <Bell size={wp(4.5)} color={colors.primary} />
                </View>
                <View>
                  <Text style={styles.actionLabel}>Notifications</Text>
                  <Text style={styles.actionSub}>Receive app notifications</Text>
                </View>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.gray200, true: colors.primaryLight }}
                thumbColor={notificationsEnabled ? colors.primary : colors.gray400}
              />
            </View>
            <View style={styles.rowDivider} />
            <TouchableOpacity
              style={styles.actionRow}
              onPress={() => router.push('/(settings)/settings')}
            >
              <View style={[styles.actionIconWrap, { backgroundColor: colors.gray100 }]}>
                <Settings size={wp(4.5)} color={colors.gray600} />
              </View>
              <Text style={[styles.actionLabel, { flex: 1 }]}>App Settings</Text>
              <ChevronRight size={wp(4.5)} color={colors.gray300} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Danger Zone */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>Danger Zone</Text>
          <View style={[styles.groupCard, styles.dangerCard]}>
            <TouchableOpacity style={styles.actionRow} onPress={handleDeleteAccount}>
              <View style={[styles.actionIconWrap, { backgroundColor: '#FEF2F2' }]}>
                <Trash2 size={wp(4.5)} color="#EF4444" />
              </View>
              <Text style={[styles.actionLabel, { flex: 1, color: '#EF4444' }]}>Delete Account</Text>
              <ChevronRight size={wp(4.5)} color="#FCA5A5" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutBtn} onPress={handleLogout} activeOpacity={0.8}>
          <LogOut size={wp(5)} color="#EF4444" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={{ height: hp(2) }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <TouchableOpacity style={styles.settingRow}>
      <View style={styles.settingText}>
        <Text style={styles.settingLabel}>{label}</Text>
        <Text style={styles.settingValue}>{value}</Text>
      </View>
      <ChevronRight size={wp(4.5)} color={colors.gray300} />
    </TouchableOpacity>
  );
}

function ActionRow({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <TouchableOpacity style={styles.actionRow}>
      <View style={[styles.actionIconWrap, { backgroundColor: colors.primaryLight }]}>
        {icon}
      </View>
      <Text style={[styles.actionLabel, { flex: 1 }]}>{label}</Text>
      <ChevronRight size={wp(4.5)} color={colors.gray300} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scroll: { flex: 1 },
  content: {
    paddingBottom: hp(4),
  },

  /* Banner */
  banner: {
    alignItems: 'center',
    paddingTop: hp(4),
    paddingBottom: hp(3.5),
    paddingHorizontal: wp(6),
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    marginBottom: hp(2),
    gap: hp(0.8),
  },
  avatarWrap: {
    position: 'relative',
    marginBottom: hp(1),
  },
  editBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: colors.white,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  fullName: {
    fontSize: wp(5.5),
    fontWeight: '700',
    color: colors.gray900,
  },
  username: {
    fontSize: wp(3.5),
    color: colors.gray500,
  },
  badges: {
    flexDirection: 'row',
    gap: wp(3),
    marginTop: hp(0.5),
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1.5),
    paddingHorizontal: wp(3.5),
    paddingVertical: hp(0.7),
    backgroundColor: '#F0FDF4',
    borderRadius: wp(5),
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  verifiedText: {
    fontSize: wp(3.2),
    fontWeight: '600',
    color: '#15803D',
  },
  tierBadge: {
    paddingHorizontal: wp(3.5),
    paddingVertical: hp(0.7),
    backgroundColor: colors.primaryLight,
    borderRadius: wp(5),
    borderWidth: 1,
    borderColor: colors.primary,
  },
  tierText: {
    fontSize: wp(3.2),
    fontWeight: '600',
    color: colors.primary,
  },

  /* Stats */
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: wp(5),
    marginBottom: hp(2.5),
    backgroundColor: colors.white,
    borderRadius: wp(4),
    borderWidth: 1,
    borderColor: colors.gray100,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: hp(2.5),
    gap: hp(0.6),
  },
  statIconWrap: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(2.5),
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(0.3),
  },
  statValue: {
    fontSize: wp(4.5),
    fontWeight: '700',
    color: colors.gray900,
  },
  statLabel: {
    fontSize: wp(2.6),
    color: colors.gray500,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    marginVertical: hp(2),
    backgroundColor: colors.gray100,
  },

  /* Groups */
  group: {
    marginHorizontal: wp(5),
    marginBottom: hp(2.5),
    gap: hp(1),
  },
  groupTitle: {
    fontSize: wp(3.3),
    fontWeight: '700',
    color: colors.gray500,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: wp(1),
  },
  groupCard: {
    backgroundColor: colors.white,
    borderRadius: wp(4),
    borderWidth: 1,
    borderColor: colors.gray100,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  dangerCard: {
    borderColor: '#FECACA',
  },
  rowDivider: {
    height: 1,
    backgroundColor: colors.gray100,
    marginLeft: wp(4),
  },

  /* Setting Row */
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
  },
  settingText: {
    flex: 1,
    gap: hp(0.4),
  },
  settingLabel: {
    fontSize: wp(3.2),
    fontWeight: '500',
    color: colors.gray500,
  },
  settingValue: {
    fontSize: wp(3.6),
    fontWeight: '600',
    color: colors.gray900,
  },

  /* Action Row */
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3.5),
    paddingVertical: hp(1.8),
    paddingHorizontal: wp(4),
  },
  actionIconWrap: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(2.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    fontSize: wp(3.6),
    fontWeight: '600',
    color: colors.gray900,
  },
  actionSub: {
    fontSize: wp(3),
    color: colors.gray500,
    marginTop: hp(0.2),
  },

  /* Switch Row */
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(1.8),
    paddingHorizontal: wp(4),
  },
  switchLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3.5),
    flex: 1,
  },

  /* Sign Out */
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(3),
    marginHorizontal: wp(5),
    marginTop: hp(1),
    paddingVertical: hp(2),
    backgroundColor: '#FEF2F2',
    borderRadius: wp(4),
    borderWidth: 1.5,
    borderColor: '#FECACA',
  },
  signOutText: {
    fontSize: wp(4),
    fontWeight: '700',
    color: '#EF4444',
  },
});
