import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';
import {
  ArrowLeft,
  Download,
  Save,
  Bold,
  Italic,
  Hash,
  Code,
  List,
  Link,
  Eye,
  Edit3,
  Minus,
} from 'lucide-react-native';

const ACCENT = colors.primary;
const ACCENT_LIGHT = colors.primaryLight;

type Mode = 'write' | 'preview';

const MARKDOWN_SHORTCUTS = [
  { label: 'H1', insert: '# ', icon: null },
  { label: 'H2', insert: '## ', icon: null },
  { label: 'H3', insert: '### ', icon: null },
];

function parseMarkdownLine(line: string) {
  if (line.startsWith('### ')) return { type: 'h3', text: line.slice(4) };
  if (line.startsWith('## '))  return { type: 'h2', text: line.slice(3) };
  if (line.startsWith('# '))   return { type: 'h1', text: line.slice(2) };
  if (line.startsWith('- ') || line.startsWith('* ')) return { type: 'li', text: line.slice(2) };
  if (line.startsWith('> '))   return { type: 'quote', text: line.slice(2) };
  if (line.startsWith('---') || line.startsWith('***')) return { type: 'hr', text: '' };
  if (line.startsWith('`') && line.endsWith('`')) return { type: 'code', text: line.slice(1, -1) };
  return { type: 'p', text: line };
}

export default function TxtCreatorScreen() {
  const router = useRouter();
  const [fileName, setFileName] = useState('Untitled Text');
  const [content, setContent] = useState('');
  const [mode, setMode] = useState<Mode>('write');
  const [saved, setSaved] = useState(false);
  const inputRef = React.useRef<TextInput>(null);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;
  const lineCount = content ? content.split('\n').length : 0;

  const insert = (text: string) => {
    setContent((prev) => prev + text);
    inputRef.current?.focus();
  };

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
          placeholder="File name"
          placeholderTextColor={colors.gray400}
        />
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: ACCENT_LIGHT }]}>
          <Download size={wp(5)} color={ACCENT} />
        </TouchableOpacity>
      </View>

      {/* Toolbar */}
      <View style={styles.toolbar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.toolbarContent}
        >
          {/* Heading shortcuts */}
          {MARKDOWN_SHORTCUTS.map((s) => (
            <TouchableOpacity
              key={s.label}
              style={styles.toolBadge}
              onPress={() => insert(s.insert)}
            >
              <Text style={styles.toolBadgeText}>{s.label}</Text>
            </TouchableOpacity>
          ))}

          <View style={styles.toolDivider} />

          <TouchableOpacity style={styles.toolBtn} onPress={() => insert('**bold**')}>
            <Bold size={wp(4.5)} color={colors.gray500} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolBtn} onPress={() => insert('*italic*')}>
            <Italic size={wp(4.5)} color={colors.gray500} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolBtn} onPress={() => insert('`code`')}>
            <Code size={wp(4.5)} color={colors.gray500} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolBtn} onPress={() => insert('\n- ')}>
            <List size={wp(4.5)} color={colors.gray500} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolBtn} onPress={() => insert('\n> ')}>
            <Hash size={wp(4.5)} color={colors.gray500} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolBtn} onPress={() => insert('[text](url)')}>
            <Link size={wp(4.5)} color={colors.gray500} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolBtn} onPress={() => insert('\n---\n')}>
            <Minus size={wp(4.5)} color={colors.gray500} />
          </TouchableOpacity>
        </ScrollView>

        {/* Write / Preview Toggle */}
        <View style={styles.modeToggle}>
          <TouchableOpacity
            style={[styles.modeBtn, mode === 'write' && styles.modeBtnActive]}
            onPress={() => setMode('write')}
          >
            <Edit3 size={wp(4)} color={mode === 'write' ? ACCENT : colors.gray400} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeBtn, mode === 'preview' && styles.modeBtnActive]}
            onPress={() => setMode('preview')}
          >
            <Eye size={wp(4)} color={mode === 'preview' ? ACCENT : colors.gray400} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Editor / Preview */}
      {mode === 'write' ? (
        <TextInput
          ref={inputRef}
          style={styles.editor}
          value={content}
          onChangeText={setContent}
          placeholder={'Start writing…\n\nTips:\n# Heading 1\n## Heading 2\n- List item\n> Blockquote\n`inline code`'}
          multiline
          placeholderTextColor={colors.gray300}
          textAlignVertical="top"
          autoCorrect={false}
          autoCapitalize="none"
        />
      ) : (
        <ScrollView style={styles.previewScroll} contentContainerStyle={styles.previewContent}>
          {content.trim() === '' ? (
            <Text style={styles.previewEmpty}>Nothing to preview yet. Switch to Write mode and start typing.</Text>
          ) : (
            content.split('\n').map((line, i) => {
              const parsed = parseMarkdownLine(line);
              if (parsed.type === 'h1') return (
                <Text key={i} style={styles.previewH1}>{parsed.text}</Text>
              );
              if (parsed.type === 'h2') return (
                <Text key={i} style={styles.previewH2}>{parsed.text}</Text>
              );
              if (parsed.type === 'h3') return (
                <Text key={i} style={styles.previewH3}>{parsed.text}</Text>
              );
              if (parsed.type === 'li') return (
                <View key={i} style={styles.previewLi}>
                  <View style={styles.previewBullet} />
                  <Text style={styles.previewLiText}>{parsed.text}</Text>
                </View>
              );
              if (parsed.type === 'quote') return (
                <View key={i} style={styles.previewQuote}>
                  <Text style={styles.previewQuoteText}>{parsed.text}</Text>
                </View>
              );
              if (parsed.type === 'hr') return (
                <View key={i} style={styles.previewHr} />
              );
              if (parsed.type === 'code') return (
                <View key={i} style={styles.previewCodeWrap}>
                  <Text style={styles.previewCode}>{parsed.text}</Text>
                </View>
              );
              if (line.trim() === '') return <View key={i} style={{ height: hp(1.5) }} />;
              return (
                <Text key={i} style={styles.previewP}>{line}</Text>
              );
            })
          )}
        </ScrollView>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerStats}>
          <Text style={styles.stat}>{wordCount}w</Text>
          <Text style={styles.statDot}>•</Text>
          <Text style={styles.stat}>{charCount}c</Text>
          <Text style={styles.statDot}>•</Text>
          <Text style={styles.stat}>{lineCount}L</Text>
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
    backgroundColor: colors.white,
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    paddingVertical: hp(0.8),
  },
  toolbarContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(4),
    gap: wp(1),
  },
  toolBadge: {
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.8),
    borderRadius: wp(1.5),
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toolBadgeText: {
    fontSize: wp(3.2),
    fontWeight: '700',
    color: colors.gray600,
  },
  toolBtn: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(2),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.gray50,
  },
  toolDivider: {
    width: 1,
    height: hp(3),
    backgroundColor: colors.gray200,
    marginHorizontal: wp(1.5),
  },
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: colors.gray100,
    borderRadius: wp(2),
    padding: wp(0.8),
    marginRight: wp(3),
    gap: wp(1),
  },
  modeBtn: {
    padding: wp(2),
    borderRadius: wp(1.5),
  },
  modeBtnActive: {
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },

  /* Write Editor */
  editor: {
    flex: 1,
    paddingHorizontal: wp(5),
    paddingVertical: hp(2.5),
    fontSize: wp(3.8),
    color: colors.gray900,
    lineHeight: hp(3.2),
    fontFamily: 'monospace',
    textAlignVertical: 'top',
  },

  /* Preview */
  previewScroll: { flex: 1 },
  previewContent: {
    paddingHorizontal: wp(6),
    paddingVertical: hp(3),
  },
  previewEmpty: {
    fontSize: wp(3.5),
    color: colors.gray400,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: hp(6),
  },
  previewH1: {
    fontSize: wp(6),
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: hp(1.5),
    marginTop: hp(1),
  },
  previewH2: {
    fontSize: wp(5),
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: hp(1.2),
    marginTop: hp(1),
  },
  previewH3: {
    fontSize: wp(4.2),
    fontWeight: '700',
    color: colors.gray700,
    marginBottom: hp(1),
    marginTop: hp(0.8),
  },
  previewP: {
    fontSize: wp(3.8),
    color: colors.gray700,
    lineHeight: hp(3),
    marginBottom: hp(0.5),
  },
  previewLi: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: wp(2.5),
    marginBottom: hp(0.8),
  },
  previewBullet: {
    width: wp(1.5),
    height: wp(1.5),
    borderRadius: wp(0.75),
    backgroundColor: ACCENT,
    marginTop: hp(1.2),
  },
  previewLiText: {
    flex: 1,
    fontSize: wp(3.8),
    color: colors.gray700,
    lineHeight: hp(3),
  },
  previewQuote: {
    borderLeftWidth: 3,
    borderLeftColor: ACCENT,
    paddingLeft: wp(4),
    paddingVertical: hp(0.5),
    marginVertical: hp(1),
    backgroundColor: ACCENT_LIGHT,
    borderRadius: wp(1),
  },
  previewQuoteText: {
    fontSize: wp(3.8),
    color: colors.gray600,
    fontStyle: 'italic',
    lineHeight: hp(3),
  },
  previewHr: {
    height: 1,
    backgroundColor: colors.gray200,
    marginVertical: hp(2),
  },
  previewCodeWrap: {
    backgroundColor: '#1E293B',
    borderRadius: wp(2),
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    marginVertical: hp(1),
  },
  previewCode: {
    fontSize: wp(3.5),
    color: '#7DD3FC',
    fontFamily: 'monospace',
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
