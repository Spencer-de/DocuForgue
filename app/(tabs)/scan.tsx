import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';
import {
  Camera,
  Sun,
  Contrast,
  Minus,
  Plus,
  ScanLine,
} from 'lucide-react-native';

type Filter = 'color' | 'grayscale' | 'bw';
type ExportFormat = 'pdf' | 'docx' | 'jpg' | 'txt';

const exportMeta: Record<ExportFormat, { color: string; bg: string }> = {
  pdf:  { color: '#EF4444', bg: '#FEF2F2' },
  docx: { color: '#2563EB', bg: '#EFF6FF' },
  jpg:  { color: '#8B5CF6', bg: '#F5F3FF' },
  txt:  { color: '#6B7280', bg: '#F9FAFB' },
};

export default function ScanScreen() {
  const [isScanning, setIsScanning]   = useState(false);
  const [pageCount, setPageCount]     = useState(0);
  const [brightness, setBrightness]   = useState(100);
  const [contrast, setContrast]       = useState(100);
  const [filter, setFilter]           = useState<Filter>('color');

  const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

  const handleExport = (_format: ExportFormat) => {};

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Scan Documents</Text>
          <Text style={styles.subtitle}>
            {isScanning
              ? pageCount > 0
                ? `${pageCount} page${pageCount !== 1 ? 's' : ''} captured`
                : 'Align document in the frame'
              : 'Use your camera to scan documents'}
          </Text>
        </View>
        {pageCount > 0 && (
          <View style={styles.pageBadge}>
            <Text style={styles.pageBadgeText}>{pageCount}</Text>
          </View>
        )}
      </View>

      {/* Camera Area */}
      {!isScanning ? (
        /* Idle state */
        <View style={styles.idleContent}>
          <View style={styles.idlePlaceholder}>
            <View style={styles.idleIconRing}>
              <Camera size={wp(12)} color={colors.primary} />
            </View>
            <Text style={styles.idleTitle}>Camera Ready</Text>
            <Text style={styles.idleHint}>Position your document and tap to start scanning</Text>
          </View>
          <AppButton
            title="Open Camera"
            onPress={() => setIsScanning(true)}
            size="lg"
            style={styles.openCamBtn}
          />
        </View>
      ) : (
        <ScrollView
          style={styles.scanScroll}
          contentContainerStyle={styles.scanContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Viewfinder */}
          <View style={styles.viewfinder}>
            <View style={styles.vfOverlay} />
            {/* Corner brackets */}
            <View style={[styles.bracket, styles.bracketTL]} />
            <View style={[styles.bracket, styles.bracketTR]} />
            <View style={[styles.bracket, styles.bracketBL]} />
            <View style={[styles.bracket, styles.bracketBR]} />
            <View style={styles.scanLineWrap}>
              <ScanLine size={wp(6)} color={colors.primary} />
              <Text style={styles.scanHint}>Align document within frame</Text>
            </View>
          </View>

          {/* Filter Pills */}
          <View style={styles.controlCard}>
            <Text style={styles.controlTitle}>Filter</Text>
            <View style={styles.filterRow}>
              {(['color', 'grayscale', 'bw'] as Filter[]).map((f) => (
                <TouchableOpacity
                  key={f}
                  style={[styles.filterPill, filter === f && styles.filterPillActive]}
                  onPress={() => setFilter(f)}
                >
                  <Text style={[styles.filterPillText, filter === f && styles.filterPillTextActive]}>
                    {f === 'bw' ? 'B&W' : f.charAt(0).toUpperCase() + f.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Brightness & Contrast */}
          <View style={styles.controlCard}>
            <View style={styles.sliderRow}>
              <View style={styles.sliderIcon}>
                <Sun size={wp(4.5)} color={colors.gray600} />
              </View>
              <Text style={styles.sliderLabel}>Brightness</Text>
              <View style={styles.sliderControls}>
                <TouchableOpacity
                  style={styles.sliderBtn}
                  onPress={() => setBrightness(clamp(brightness - 10, 0, 200))}
                >
                  <Minus size={wp(3.5)} color={colors.gray600} />
                </TouchableOpacity>
                <Text style={styles.sliderValue}>{brightness}%</Text>
                <TouchableOpacity
                  style={styles.sliderBtn}
                  onPress={() => setBrightness(clamp(brightness + 10, 0, 200))}
                >
                  <Plus size={wp(3.5)} color={colors.gray600} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={[styles.sliderRow, { borderTopWidth: 1, borderTopColor: colors.gray100, paddingTop: hp(1.5) }]}>
              <View style={styles.sliderIcon}>
                <Contrast size={wp(4.5)} color={colors.gray600} />
              </View>
              <Text style={styles.sliderLabel}>Contrast</Text>
              <View style={styles.sliderControls}>
                <TouchableOpacity
                  style={styles.sliderBtn}
                  onPress={() => setContrast(clamp(contrast - 10, 0, 200))}
                >
                  <Minus size={wp(3.5)} color={colors.gray600} />
                </TouchableOpacity>
                <Text style={styles.sliderValue}>{contrast}%</Text>
                <TouchableOpacity
                  style={styles.sliderBtn}
                  onPress={() => setContrast(clamp(contrast + 10, 0, 200))}
                >
                  <Plus size={wp(3.5)} color={colors.gray600} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Page Counter + Capture */}
          <View style={styles.captureRow}>
            <TouchableOpacity
              style={styles.counterBtn}
              onPress={() => pageCount > 0 && setPageCount(pageCount - 1)}
            >
              <Minus size={wp(5)} color={colors.gray600} />
            </TouchableOpacity>
            <View style={styles.pageDisplay}>
              <Text style={styles.pageNum}>{pageCount > 0 ? pageCount : '—'}</Text>
              <Text style={styles.pageLabel}>pages</Text>
            </View>
            <TouchableOpacity
              style={[styles.captureBtn]}
              onPress={() => setPageCount(pageCount + 1)}
            >
              <Camera size={wp(7)} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.counterBtn}
              onPress={() => setPageCount(pageCount + 1)}
            >
              <Plus size={wp(5)} color={colors.gray600} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {/* Export Section */}
      {pageCount > 0 && (
        <View style={styles.exportSection}>
          <Text style={styles.exportTitle}>Export as</Text>
          <View style={styles.exportRow}>
            {(['pdf', 'docx', 'jpg', 'txt'] as ExportFormat[]).map((fmt) => {
              const m = exportMeta[fmt];
              return (
                <TouchableOpacity
                  key={fmt}
                  style={[styles.exportBtn, { backgroundColor: m.bg, borderColor: m.color }]}
                  onPress={() => handleExport(fmt)}
                >
                  <Text style={[styles.exportBtnText, { color: m.color }]}>
                    {fmt.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const BRACKET = wp(7);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(6),
    paddingTop: hp(2),
    paddingBottom: hp(2),
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  title: {
    fontSize: wp(6),
    fontWeight: '700',
    color: colors.gray900,
  },
  subtitle: {
    fontSize: wp(3.3),
    color: colors.gray500,
    marginTop: hp(0.3),
  },
  pageBadge: {
    minWidth: wp(9),
    height: wp(9),
    borderRadius: wp(4.5),
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(2),
  },
  pageBadgeText: {
    fontSize: wp(4),
    fontWeight: '700',
    color: colors.white,
  },

  /* Idle */
  idleContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(8),
    gap: hp(4),
  },
  idlePlaceholder: {
    alignItems: 'center',
    gap: hp(2),
  },
  idleIconRing: {
    width: wp(32),
    height: wp(32),
    borderRadius: wp(16),
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1),
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
  },
  idleTitle: {
    fontSize: wp(5),
    fontWeight: '700',
    color: colors.gray900,
  },
  idleHint: {
    fontSize: wp(3.5),
    color: colors.gray500,
    textAlign: 'center',
    lineHeight: hp(2.8),
  },
  openCamBtn: {
    width: '100%',
  },

  /* Scanning */
  scanScroll: { flex: 1 },
  scanContent: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(2.5),
    gap: hp(2.5),
  },

  /* Viewfinder */
  viewfinder: {
    height: hp(35),
    backgroundColor: '#0F172A',
    borderRadius: wp(4),
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  vfOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15,23,42,0.7)',
  },
  bracket: {
    position: 'absolute',
    width: BRACKET,
    height: BRACKET,
    borderColor: colors.primary,
  },
  bracketTL: {
    top: hp(2),
    left: wp(5),
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderTopLeftRadius: wp(1),
  },
  bracketTR: {
    top: hp(2),
    right: wp(5),
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderTopRightRadius: wp(1),
  },
  bracketBL: {
    bottom: hp(2),
    left: wp(5),
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderBottomLeftRadius: wp(1),
  },
  bracketBR: {
    bottom: hp(2),
    right: wp(5),
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderBottomRightRadius: wp(1),
  },
  scanLineWrap: {
    alignItems: 'center',
    gap: hp(1),
  },
  scanHint: {
    fontSize: wp(3.5),
    fontWeight: '500',
    color: 'rgba(255,255,255,0.7)',
  },

  /* Control Cards */
  controlCard: {
    backgroundColor: colors.gray50,
    borderRadius: wp(3.5),
    padding: wp(4),
    borderWidth: 1,
    borderColor: colors.gray100,
    gap: hp(1.5),
  },
  controlTitle: {
    fontSize: wp(3.3),
    fontWeight: '700',
    color: colors.gray600,
  },
  filterRow: {
    flexDirection: 'row',
    gap: wp(2),
  },
  filterPill: {
    flex: 1,
    paddingVertical: hp(1.2),
    borderRadius: wp(2),
    borderWidth: 1.5,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  filterPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterPillText: {
    fontSize: wp(3.2),
    fontWeight: '600',
    color: colors.gray600,
  },
  filterPillTextActive: {
    color: colors.white,
  },

  /* Sliders */
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
  },
  sliderIcon: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(2),
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderLabel: {
    flex: 1,
    fontSize: wp(3.5),
    fontWeight: '600',
    color: colors.gray700,
  },
  sliderControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
  },
  sliderBtn: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(2),
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderValue: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: colors.primary,
    minWidth: wp(10),
    textAlign: 'center',
  },

  /* Capture Row */
  captureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(5),
    paddingVertical: hp(1),
  },
  counterBtn: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageDisplay: {
    alignItems: 'center',
    minWidth: wp(16),
  },
  pageNum: {
    fontSize: wp(6),
    fontWeight: '700',
    color: colors.gray900,
  },
  pageLabel: {
    fontSize: wp(3),
    color: colors.gray500,
  },
  captureBtn: {
    width: wp(18),
    height: wp(18),
    borderRadius: wp(9),
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },

  /* Export */
  exportSection: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(2.5),
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
    gap: hp(1.5),
  },
  exportTitle: {
    fontSize: wp(3.3),
    fontWeight: '700',
    color: colors.gray600,
  },
  exportRow: {
    flexDirection: 'row',
    gap: wp(2.5),
  },
  exportBtn: {
    flex: 1,
    paddingVertical: hp(1.5),
    borderRadius: wp(2.5),
    borderWidth: 1.5,
    alignItems: 'center',
  },
  exportBtnText: {
    fontSize: wp(3.2),
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
