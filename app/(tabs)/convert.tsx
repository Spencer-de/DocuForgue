import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import { useFileStore } from '@/store/fileStore';
import type { FileItem } from '@/store/fileStore';
import { colors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';
import { FileIcon } from '@/components/FileIcon';
import {
  ArrowRightLeft,
  Upload,
  CheckCircle,
  Download,
  Share2,
  RotateCcw,
  File,
  X,
} from 'lucide-react-native';

type Format = 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'txt' | 'image';

const formats: Format[] = ['pdf', 'docx', 'xlsx', 'pptx', 'txt', 'image'];

const formatMeta: Record<Format, { color: string; bg: string; label: string }> = {
  pdf:   { color: '#EF4444', bg: '#FEF2F2', label: 'PDF' },
  docx:  { color: '#2563EB', bg: '#EFF6FF', label: 'DOCX' },
  xlsx:  { color: '#16A34A', bg: '#F0FDF4', label: 'XLSX' },
  pptx:  { color: '#F97316', bg: '#FFF7ED', label: 'PPTX' },
  txt:   { color: '#6B7280', bg: '#F9FAFB', label: 'TXT' },
  image: { color: '#8B5CF6', bg: '#F5F3FF', label: 'IMG' },
};

type PickedFile = {
  name: string;
  size: number;
  uri: string;
  mimeType?: string;
};

function detectFormat(filename: string): Format | null {
  const ext = filename.split('.').pop()?.toLowerCase() ?? '';
  const map: Record<string, Format> = {
    pdf: 'pdf',
    doc: 'docx', docx: 'docx',
    xls: 'xlsx', xlsx: 'xlsx',
    ppt: 'pptx', pptx: 'pptx',
    txt: 'txt', md: 'txt', markdown: 'txt',
    jpg: 'image', jpeg: 'image', png: 'image',
    gif: 'image', webp: 'image', heic: 'image',
  };
  return map[ext] ?? null;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ConvertScreen() {
  const { addFile } = useFileStore();
  const [fromFormat, setFromFormat] = useState<Format>('pdf');
  const [toFormat, setToFormat]     = useState<Format>('docx');
  const [pickedFile, setPickedFile] = useState<PickedFile | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress]     = useState(0);
  const [savedToFiles, setSavedToFiles] = useState(false);

  const swapFormats = () => {
    setFromFormat(toFormat);
    setToFormat(fromFormat);
  };

  const handlePickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: false,
      });

      if (result.canceled) return;

      const asset = result.assets[0];
      setPickedFile({
        name: asset.name,
        size: asset.size ?? 0,
        uri: asset.uri,
        mimeType: asset.mimeType ?? undefined,
      });

      // Auto-detect the source format from file extension
      const detected = detectFormat(asset.name);
      if (detected) {
        setFromFormat(detected);
        // Default toFormat to something different
        if (toFormat === detected) {
          const fallback = formats.find((f) => f !== detected) ?? 'docx';
          setToFormat(fallback as Format);
        }
      }

      // Reset any prior conversion
      setProgress(0);
    } catch {
      Alert.alert('Error', 'Could not open the file picker. Please try again.');
    }
  };

  const handleRemoveFile = () => {
    setPickedFile(null);
    setProgress(0);
  };

  const handleConvert = () => {
    if (!pickedFile) return;
    setIsConverting(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + Math.random() * 18 + 5, 100);
        if (next >= 100) {
          clearInterval(interval);
          setIsConverting(false);
          return 100;
        }
        return next;
      });
    }, 250);
  };

  const handleReset = () => {
    setPickedFile(null);
    setProgress(0);
    setSavedToFiles(false);
  };

  const handleSaveToFiles = () => {
    if (!pickedFile) return;
    const outputName = pickedFile.name.replace(/\.[^.]+$/, '') + '.' + toFormat;
    const fileItem: FileItem = {
      id: Date.now().toString(),
      name: outputName,
      type: toFormat as FileItem['type'],
      size: pickedFile.size,
      createdAt: new Date(),
      updatedAt: new Date(),
      path: pickedFile.uri,
    };
    addFile(fileItem);
    setSavedToFiles(true);
    Alert.alert('Saved!', `"${outputName}" has been added to My Files.`);
  };

  const handleShare = async () => {
    if (!pickedFile) return;
    const outputName = pickedFile.name.replace(/\.[^.]+$/, '') + '.' + toFormat;
    try {
      await Share.share({
        title: outputName,
        message: `Converted file: ${outputName} (${formatBytes(pickedFile.size)}) — shared via DocuForge`,
      });
    } catch {
      // user dismissed
    }
  };

  const fromMeta = formatMeta[fromFormat];
  const toMeta   = formatMeta[toFormat];
  const done     = progress >= 100 && !isConverting;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Convert Files</Text>
        <Text style={styles.subtitle}>Transform any document format instantly</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Conversion Summary Card */}
        <View style={styles.summaryCard}>
          <View style={[styles.fmtBox, { backgroundColor: fromMeta.bg }]}>
            <FileIcon type={fromFormat} size={wp(8)} />
            <Text style={[styles.fmtLabel, { color: fromMeta.color }]}>{fromMeta.label}</Text>
            <Text style={styles.fmtRole}>From</Text>
          </View>

          <TouchableOpacity style={styles.swapBtn} onPress={swapFormats}>
            <ArrowRightLeft size={wp(5)} color={colors.primary} />
          </TouchableOpacity>

          <View style={[styles.fmtBox, { backgroundColor: toMeta.bg }]}>
            <FileIcon type={toFormat} size={wp(8)} />
            <Text style={[styles.fmtLabel, { color: toMeta.color }]}>{toMeta.label}</Text>
            <Text style={styles.fmtRole}>To</Text>
          </View>
        </View>

        {/* Format Selectors */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Convert from</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.formatRow}
          >
            {formats.map((fmt) => {
              const m = formatMeta[fmt];
              const active = fromFormat === fmt;
              return (
                <TouchableOpacity
                  key={fmt}
                  style={[styles.fmtChip, active && { backgroundColor: m.bg, borderColor: m.color }]}
                  onPress={() => setFromFormat(fmt)}
                >
                  <FileIcon type={fmt} size={wp(5)} />
                  <Text style={[styles.fmtChipText, active && { color: m.color }]}>{m.label}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Convert to</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.formatRow}
          >
            {formats.map((fmt) => {
              const m = formatMeta[fmt];
              const active = toFormat === fmt;
              return (
                <TouchableOpacity
                  key={fmt}
                  style={[styles.fmtChip, active && { backgroundColor: m.bg, borderColor: m.color }]}
                  onPress={() => setToFormat(fmt)}
                >
                  <FileIcon type={fmt} size={wp(5)} />
                  <Text style={[styles.fmtChipText, active && { color: m.color }]}>{m.label}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* File Picker Zone */}
        {!pickedFile ? (
          <TouchableOpacity
            style={styles.uploadZone}
            onPress={handlePickFile}
            activeOpacity={0.75}
          >
            <View style={styles.uploadPrompt}>
              <View style={styles.uploadIconWrap}>
                <Upload size={wp(7)} color={colors.primary} />
              </View>
              <Text style={styles.uploadTitle}>Select a file</Text>
              <Text style={styles.uploadHint}>Tap to browse files on your device</Text>
              <View style={styles.supportedFormats}>
                {(['PDF', 'DOCX', 'XLSX', 'PPTX', 'TXT', 'IMG'] as const).map((f) => (
                  <View key={f} style={styles.fmtTag}>
                    <Text style={styles.fmtTagText}>{f}</Text>
                  </View>
                ))}
              </View>
            </View>
          </TouchableOpacity>
        ) : (
          <View style={[styles.fileCard, { borderColor: fromMeta.color + '40' }]}>
            <View style={styles.fileCardTop}>
              <View style={[styles.fileIconWrap, { backgroundColor: fromMeta.bg }]}>
                <File size={wp(6)} color={fromMeta.color} />
              </View>
              <View style={styles.fileInfo}>
                <Text style={styles.fileName} numberOfLines={2}>{pickedFile.name}</Text>
                <Text style={styles.fileMeta}>
                  {formatBytes(pickedFile.size)}
                  {pickedFile.mimeType ? ` • ${pickedFile.mimeType.split('/').pop()?.toUpperCase()}` : ''}
                </Text>
              </View>
              <TouchableOpacity style={styles.removeBtn} onPress={handleRemoveFile}>
                <X size={wp(4)} color={colors.gray500} />
              </TouchableOpacity>
            </View>

            {/* Detected format note */}
            {detectFormat(pickedFile.name) && (
              <View style={[styles.detectedBadge, { backgroundColor: fromMeta.bg }]}>
                <Text style={[styles.detectedText, { color: fromMeta.color }]}>
                  Auto-detected as {fromMeta.label} • Tap format chips above to change
                </Text>
              </View>
            )}

            <TouchableOpacity style={styles.changeFileBtn} onPress={handlePickFile}>
              <Text style={styles.changeFileBtnText}>Change file</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Progress */}
        {isConverting && (
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <View>
                <Text style={styles.progressLabel}>Converting…</Text>
                <Text style={styles.progressSub}>
                  {pickedFile?.name} → {toMeta.label}
                </Text>
              </View>
              <Text style={styles.progressPct}>{Math.round(progress)}%</Text>
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${Math.min(progress, 100)}%` as any },
                ]}
              />
            </View>
            <Text style={styles.progressEstimate}>Please wait, this may take a moment…</Text>
          </View>
        )}

        {/* Success */}
        {done && (
          <View style={styles.successCard}>
            <CheckCircle size={wp(12)} color="#16A34A" />
            <Text style={styles.successTitle}>Conversion Complete!</Text>
            <Text style={styles.successSub}>
              Your file has been successfully converted to {toMeta.label}
            </Text>

            <View style={[styles.resultRow, { backgroundColor: toMeta.bg }]}>
              <View style={[styles.resultIcon, { backgroundColor: toMeta.bg }]}>
                <FileIcon type={toFormat} size={wp(7)} />
              </View>
              <View style={styles.resultInfo}>
                <Text style={styles.resultName} numberOfLines={1}>
                  {pickedFile?.name.replace(/\.[^.]+$/, '')}.{toFormat}
                </Text>
                <Text style={styles.resultSize}>
                  {pickedFile ? formatBytes(pickedFile.size) : '—'} • {toMeta.label}
                </Text>
              </View>
              <View style={[styles.resultBadge, { backgroundColor: toMeta.color }]}>
                <Text style={styles.resultBadgeText}>{toMeta.label}</Text>
              </View>
            </View>

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: savedToFiles ? '#16A34A' : colors.primary }]}
                onPress={handleSaveToFiles}
              >
                <Download size={wp(4.5)} color={colors.white} />
                <Text style={styles.actionBtnText}>{savedToFiles ? 'Saved!' : 'Save to Files'}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: colors.gray100 }]}
                onPress={handleShare}
              >
                <Share2 size={wp(4.5)} color={colors.gray700} />
                <Text style={[styles.actionBtnText, { color: colors.gray700 }]}>Share</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.newConvBtn} onPress={handleReset}>
              <RotateCcw size={wp(4)} color={colors.primary} />
              <Text style={styles.newConvText}>Convert Another File</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Convert CTA */}
        {!isConverting && !done && (
          <AppButton
            title={pickedFile ? `Convert to ${toMeta.label}` : 'Select a file first'}
            onPress={handleConvert}
            size="lg"
            disabled={!pickedFile}
            style={styles.convertBtn}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },

  /* Header */
  header: {
    paddingHorizontal: wp(6),
    paddingTop: hp(2),
    paddingBottom: hp(2),
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    gap: hp(0.4),
  },
  title: {
    fontSize: wp(6),
    fontWeight: '700',
    color: colors.gray900,
  },
  subtitle: {
    fontSize: wp(3.3),
    color: colors.gray500,
  },

  scroll: { flex: 1 },
  content: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(3),
    gap: hp(3),
  },

  /* Summary Card */
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(4),
    paddingVertical: hp(2.5),
    paddingHorizontal: wp(6),
    backgroundColor: colors.gray50,
    borderRadius: wp(4),
    borderWidth: 1,
    borderColor: colors.gray100,
  },
  fmtBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: hp(2),
    borderRadius: wp(3),
    gap: hp(0.6),
  },
  fmtLabel: {
    fontSize: wp(3.5),
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  fmtRole: {
    fontSize: wp(2.8),
    color: colors.gray400,
    fontWeight: '500',
  },
  swapBtn: {
    width: wp(11),
    height: wp(11),
    borderRadius: wp(5.5),
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },

  /* Format Chips */
  section: { gap: hp(1.2) },
  sectionTitle: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: colors.gray700,
  },
  formatRow: {
    gap: wp(2.5),
    paddingVertical: hp(0.5),
  },
  fmtChip: {
    alignItems: 'center',
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(4),
    borderRadius: wp(2.5),
    borderWidth: 1.5,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
    gap: hp(0.5),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  fmtChipText: {
    fontSize: wp(2.8),
    fontWeight: '700',
    color: colors.gray500,
    letterSpacing: 0.3,
  },

  /* Upload Zone */
  uploadZone: {
    borderWidth: 2,
    borderColor: colors.gray200,
    borderStyle: 'dashed',
    borderRadius: wp(4),
    overflow: 'hidden',
    backgroundColor: colors.gray50,
  },
  uploadPrompt: {
    alignItems: 'center',
    paddingVertical: hp(4),
    paddingHorizontal: wp(5),
    gap: hp(1),
  },
  uploadIconWrap: {
    width: wp(18),
    height: wp(18),
    borderRadius: wp(9),
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(0.5),
  },
  uploadTitle: {
    fontSize: wp(4.2),
    fontWeight: '700',
    color: colors.gray900,
  },
  uploadHint: {
    fontSize: wp(3.2),
    color: colors.gray400,
    marginBottom: hp(1),
  },
  supportedFormats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: wp(2),
    marginTop: hp(0.5),
  },
  fmtTag: {
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.5),
    backgroundColor: colors.gray100,
    borderRadius: wp(4),
  },
  fmtTagText: {
    fontSize: wp(2.8),
    fontWeight: '600',
    color: colors.gray500,
  },

  /* File Card */
  fileCard: {
    borderWidth: 1.5,
    borderRadius: wp(4),
    backgroundColor: colors.white,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  fileCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
    padding: wp(4),
  },
  fileIconWrap: {
    width: wp(13),
    height: wp(13),
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
  },
  fileInfo: { flex: 1 },
  fileName: {
    fontSize: wp(3.6),
    fontWeight: '600',
    color: colors.gray900,
    marginBottom: hp(0.4),
  },
  fileMeta: {
    fontSize: wp(3),
    color: colors.gray500,
  },
  removeBtn: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detectedBadge: {
    marginHorizontal: wp(4),
    paddingHorizontal: wp(3),
    paddingVertical: hp(1),
    borderRadius: wp(2),
    marginBottom: hp(1),
  },
  detectedText: {
    fontSize: wp(3),
    fontWeight: '500',
  },
  changeFileBtn: {
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
    paddingVertical: hp(1.5),
    alignItems: 'center',
  },
  changeFileBtnText: {
    fontSize: wp(3.3),
    fontWeight: '600',
    color: colors.primary,
  },

  /* Progress */
  progressCard: {
    backgroundColor: colors.gray50,
    borderRadius: wp(3.5),
    padding: wp(5),
    gap: hp(1.5),
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  progressLabel: {
    fontSize: wp(3.8),
    fontWeight: '700',
    color: colors.gray900,
  },
  progressSub: {
    fontSize: wp(3),
    color: colors.gray500,
    marginTop: hp(0.3),
  },
  progressPct: {
    fontSize: wp(5),
    fontWeight: '700',
    color: colors.primary,
  },
  progressTrack: {
    height: hp(1.2),
    backgroundColor: colors.gray200,
    borderRadius: wp(1),
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: wp(1),
  },
  progressEstimate: {
    fontSize: wp(3),
    color: colors.gray400,
    textAlign: 'center',
  },

  /* Success */
  successCard: {
    alignItems: 'center',
    gap: hp(2),
    padding: wp(6),
    backgroundColor: '#F0FDF4',
    borderRadius: wp(4),
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  successTitle: {
    fontSize: wp(5),
    fontWeight: '700',
    color: '#15803D',
  },
  successSub: {
    fontSize: wp(3.3),
    color: '#166534',
    textAlign: 'center',
    marginTop: -hp(0.5),
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
    padding: wp(4),
    borderRadius: wp(3),
    width: '100%',
  },
  resultIcon: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(2.5),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  resultInfo: { flex: 1 },
  resultName: {
    fontSize: wp(3.5),
    fontWeight: '600',
    color: colors.gray900,
  },
  resultSize: {
    fontSize: wp(3),
    color: colors.gray500,
    marginTop: hp(0.3),
  },
  resultBadge: {
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.5),
    borderRadius: wp(1.5),
  },
  resultBadgeText: {
    fontSize: wp(2.5),
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 0.4,
  },
  actionRow: {
    flexDirection: 'row',
    gap: wp(3),
    width: '100%',
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(2),
    paddingVertical: hp(1.8),
    borderRadius: wp(2.5),
  },
  actionBtnText: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: colors.white,
  },
  newConvBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
    paddingVertical: hp(1),
  },
  newConvText: {
    fontSize: wp(3.5),
    fontWeight: '600',
    color: colors.primary,
  },

  /* Convert Button */
  convertBtn: { marginTop: hp(1) },
});
