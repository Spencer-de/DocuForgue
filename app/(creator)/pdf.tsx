import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';
import {
  ArrowLeft,
  Download,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  Save,
  FileText,
} from 'lucide-react-native';

const ACCENT = '#EF4444';
const ACCENT_LIGHT = '#FEF2F2';

type Alignment = 'left' | 'center' | 'right';

export default function PdfCreatorScreen() {
  const router = useRouter();
  const [fileName, setFileName] = useState('Untitled PDF');
  const [content, setContent] = useState('');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [alignment, setAlignment] = useState<Alignment>('left');
  const [saved, setSaved] = useState(false);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;
  const pageCount = Math.max(1, Math.ceil(wordCount / 300));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ArrowLeft size={wp(5.5)} color={colors.gray700} />
        </TouchableOpacity>
        <TextInput
          style={styles.fileNameInput}
          value={fileName}
          onChangeText={setFileName}
          placeholder="Document name"
          placeholderTextColor={colors.gray400}
        />
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: ACCENT_LIGHT }]}>
          <Download size={wp(5)} color={ACCENT} />
        </TouchableOpacity>
      </View>

      {/* Toolbar */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.toolbar}
        contentContainerStyle={styles.toolbarContent}
      >
        <TouchableOpacity
          style={[styles.toolBtn, isBold && styles.toolBtnActive]}
          onPress={() => setIsBold(!isBold)}
        >
          <Bold size={wp(4.5)} color={isBold ? ACCENT : colors.gray500} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toolBtn, isItalic && styles.toolBtnActive]}
          onPress={() => setIsItalic(!isItalic)}
        >
          <Italic size={wp(4.5)} color={isItalic ? ACCENT : colors.gray500} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toolBtn, isUnderline && styles.toolBtnActive]}
          onPress={() => setIsUnderline(!isUnderline)}
        >
          <Underline size={wp(4.5)} color={isUnderline ? ACCENT : colors.gray500} />
        </TouchableOpacity>

        <View style={styles.toolDivider} />

        <TouchableOpacity
          style={[styles.toolBtn, alignment === 'left' && styles.toolBtnActive]}
          onPress={() => setAlignment('left')}
        >
          <AlignLeft size={wp(4.5)} color={alignment === 'left' ? ACCENT : colors.gray500} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toolBtn, alignment === 'center' && styles.toolBtnActive]}
          onPress={() => setAlignment('center')}
        >
          <AlignCenter size={wp(4.5)} color={alignment === 'center' ? ACCENT : colors.gray500} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toolBtn, alignment === 'right' && styles.toolBtnActive]}
          onPress={() => setAlignment('right')}
        >
          <AlignRight size={wp(4.5)} color={alignment === 'right' ? ACCENT : colors.gray500} />
        </TouchableOpacity>

        <View style={styles.toolDivider} />

        <TouchableOpacity style={styles.toolBtn}>
          <List size={wp(4.5)} color={colors.gray500} />
        </TouchableOpacity>
      </ScrollView>

      {/* Page Editor */}
      <ScrollView
        style={styles.editorScroll}
        contentContainerStyle={styles.editorContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.pageHeader}>
          <View style={[styles.pageAccentBar, { backgroundColor: ACCENT }]} />
          <View style={styles.pageHeaderText}>
            <FileText size={wp(3.5)} color={ACCENT} />
            <Text style={styles.pageLabel}>Page {pageCount}</Text>
          </View>
        </View>

        {/* A4-like page */}
        <View style={styles.page}>
          <TextInput
            style={[
              styles.editor,
              { fontWeight: isBold ? '700' : '400' },
              { fontStyle: isItalic ? 'italic' : 'normal' },
              { textAlign: alignment },
              isUnderline && { textDecorationLine: 'underline' },
            ]}
            placeholder="Start writing your PDF document…"
            value={content}
            onChangeText={setContent}
            multiline
            placeholderTextColor={colors.gray300}
            textAlignVertical="top"
          />
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerStats}>
          <Text style={styles.stat}>{wordCount} words</Text>
          <Text style={styles.statDot}>•</Text>
          <Text style={styles.stat}>{charCount} chars</Text>
          <Text style={styles.statDot}>•</Text>
          <Text style={styles.stat}>{pageCount} page{pageCount !== 1 ? 's' : ''}</Text>
        </View>
        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: saved ? '#16A34A' : ACCENT }]}
          onPress={handleSave}
        >
          <Save size={wp(3.8)} color={colors.white} />
          <Text style={styles.saveBtnText}>{saved ? 'Saved!' : 'Save'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    gap: wp(3),
  },
  iconBtn: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(2.5),
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fileNameInput: {
    flex: 1,
    fontSize: wp(4),
    fontWeight: '600',
    color: colors.gray900,
  },

  /* Toolbar */
  toolbar: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    maxHeight: hp(7),
  },
  toolbarContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    gap: wp(1),
  },
  toolBtn: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(2),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.gray50,
  },
  toolBtnActive: {
    backgroundColor: ACCENT_LIGHT,
  },
  toolDivider: {
    width: 1,
    height: hp(3),
    backgroundColor: colors.gray200,
    marginHorizontal: wp(1.5),
  },

  /* Editor */
  editorScroll: { flex: 1 },
  editorContent: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2.5),
    alignItems: 'center',
  },
  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: hp(1.5),
    gap: wp(2),
  },
  pageAccentBar: {
    width: wp(1),
    height: hp(3),
    borderRadius: wp(0.5),
  },
  pageHeaderText: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1.5),
  },
  pageLabel: {
    fontSize: wp(3.2),
    fontWeight: '600',
    color: ACCENT,
  },
  page: {
    width: '100%',
    minHeight: hp(70),
    backgroundColor: colors.white,
    borderRadius: wp(3),
    padding: wp(6),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: colors.gray100,
  },
  editor: {
    flex: 1,
    fontSize: wp(4),
    color: colors.gray900,
    lineHeight: hp(3.2),
    minHeight: hp(60),
  },

  /* Footer */
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.8),
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
  },
  footerStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  stat: {
    fontSize: wp(3),
    color: colors.gray500,
  },
  statDot: {
    fontSize: wp(3),
    color: colors.gray300,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.2),
    borderRadius: wp(2),
  },
  saveBtnText: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: colors.white,
  },
});
