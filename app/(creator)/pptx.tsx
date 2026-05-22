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
  Plus,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Save,
  Copy,
  Layout,
} from 'lucide-react-native';

const ACCENT = '#F97316';
const ACCENT_LIGHT = '#FFF7ED';

type Slide = {
  id: string;
  title: string;
  body: string;
  bg: string;
};

const BG_PALETTE = ['#FFFFFF', '#F0F9FF', '#FFF7ED', '#F0FDF4', '#FAF5FF', '#FEF2F2'];

function makeSlide(index: number): Slide {
  return {
    id: String(Date.now() + index),
    title: index === 0 ? 'Presentation Title' : `Slide ${index + 1}`,
    body: '',
    bg: BG_PALETTE[index % BG_PALETTE.length],
  };
}

export default function PptxCreatorScreen() {
  const router = useRouter();
  const [fileName, setFileName] = useState('Untitled Presentation');
  const [slides, setSlides] = useState<Slide[]>([makeSlide(0)]);
  const [current, setCurrent] = useState(0);
  const [saved, setSaved] = useState(false);

  const slide = slides[current];

  const updateSlide = (field: keyof Slide, value: string) => {
    setSlides((prev) =>
      prev.map((s, i) => (i === current ? { ...s, [field]: value } : s))
    );
  };

  const addSlide = () => {
    const newSlide = makeSlide(slides.length);
    setSlides((prev) => [...prev, newSlide]);
    setCurrent(slides.length);
  };

  const duplicateSlide = () => {
    const dup: Slide = { ...slide, id: String(Date.now()) };
    const updated = [...slides];
    updated.splice(current + 1, 0, dup);
    setSlides(updated);
    setCurrent(current + 1);
  };

  const deleteSlide = () => {
    if (slides.length === 1) return;
    const updated = slides.filter((_, i) => i !== current);
    setSlides(updated);
    setCurrent(Math.max(0, current - 1));
  };

  const goTo = (index: number) => {
    if (index >= 0 && index < slides.length) setCurrent(index);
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
          placeholder="Presentation name"
          placeholderTextColor={colors.gray400}
        />
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: ACCENT_LIGHT }]}>
          <Download size={wp(5)} color={ACCENT} />
        </TouchableOpacity>
      </View>

      {/* Slide Strip */}
      <View style={styles.stripWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.stripContent}
        >
          {slides.map((s, i) => (
            <TouchableOpacity
              key={s.id}
              style={[styles.thumbnail, i === current && styles.thumbnailActive]}
              onPress={() => goTo(i)}
            >
              <View style={[styles.thumbPage, { backgroundColor: s.bg }]}>
                <Text style={styles.thumbTitle} numberOfLines={1}>
                  {s.title || `Slide ${i + 1}`}
                </Text>
                {s.body ? (
                  <Text style={styles.thumbBody} numberOfLines={2}>{s.body}</Text>
                ) : null}
              </View>
              <Text style={[styles.thumbNum, i === current && styles.thumbNumActive]}>
                {i + 1}
              </Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.addSlideBtn} onPress={addSlide}>
            <Plus size={wp(5)} color={ACCENT} />
            <Text style={styles.addSlideBtnText}>Add</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Slide Editor */}
      <ScrollView
        style={styles.editorScroll}
        contentContainerStyle={styles.editorContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Slide actions */}
        <View style={styles.slideActions}>
          <View style={styles.slideCounter}>
            <Layout size={wp(3.5)} color={ACCENT} />
            <Text style={styles.slideCounterText}>
              Slide {current + 1} of {slides.length}
            </Text>
          </View>
          <View style={styles.slideActionBtns}>
            <TouchableOpacity style={styles.actionBtn} onPress={duplicateSlide}>
              <Copy size={wp(4)} color={colors.gray500} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, slides.length === 1 && styles.actionBtnDisabled]}
              onPress={deleteSlide}
            >
              <Trash2 size={wp(4)} color={slides.length === 1 ? colors.gray300 : '#EF4444'} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Slide Canvas */}
        <View style={[styles.slideCanvas, { backgroundColor: slide.bg }]}>
          {/* Slide number watermark */}
          <Text style={styles.slideWatermark}>{current + 1}</Text>

          {/* Title input */}
          <TextInput
            style={styles.slideTitle}
            value={slide.title}
            onChangeText={(v) => updateSlide('title', v)}
            placeholder="Click to add title"
            placeholderTextColor="rgba(0,0,0,0.2)"
            multiline
          />

          <View style={styles.slideDivider} />

          {/* Body input */}
          <TextInput
            style={styles.slideBody}
            value={slide.body}
            onChangeText={(v) => updateSlide('body', v)}
            placeholder="Click to add content, bullet points, or notes…"
            placeholderTextColor="rgba(0,0,0,0.2)"
            multiline
            textAlignVertical="top"
          />
        </View>

        {/* Slide navigation */}
        <View style={styles.navRow}>
          <TouchableOpacity
            style={[styles.navBtn, current === 0 && styles.navBtnDisabled]}
            onPress={() => goTo(current - 1)}
          >
            <ChevronLeft size={wp(5)} color={current === 0 ? colors.gray300 : ACCENT} />
            <Text style={[styles.navBtnText, current === 0 && styles.navBtnTextDisabled]}>
              Prev
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.addMidBtn} onPress={addSlide}>
            <Plus size={wp(4.5)} color={colors.white} />
            <Text style={styles.addMidBtnText}>New Slide</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.navBtn, current === slides.length - 1 && styles.navBtnDisabled]}
            onPress={() => goTo(current + 1)}
          >
            <Text style={[styles.navBtnText, current === slides.length - 1 && styles.navBtnTextDisabled]}>
              Next
            </Text>
            <ChevronRight size={wp(5)} color={current === slides.length - 1 ? colors.gray300 : ACCENT} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerInfo}>
          {slides.length} slide{slides.length !== 1 ? 's' : ''}
          {' • '}
          {slides.filter((s) => s.body.trim()).length} with content
        </Text>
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

  /* Slide Strip */
  stripWrap: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    maxHeight: hp(14),
  },
  stripContent: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    gap: wp(2.5),
    alignItems: 'center',
  },
  thumbnail: {
    alignItems: 'center',
    gap: hp(0.5),
  },
  thumbnailActive: {},
  thumbPage: {
    width: wp(18),
    height: hp(9),
    borderRadius: wp(1.5),
    borderWidth: 2,
    borderColor: colors.gray200,
    padding: wp(1.5),
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumbTitle: {
    fontSize: wp(2.2),
    fontWeight: '700',
    color: colors.gray800,
  },
  thumbBody: {
    fontSize: wp(1.8),
    color: colors.gray500,
    marginTop: hp(0.3),
  },
  thumbNum: {
    fontSize: wp(2.8),
    fontWeight: '600',
    color: colors.gray400,
  },
  thumbNumActive: {
    color: ACCENT,
  },
  addSlideBtn: {
    width: wp(14),
    height: hp(9),
    borderRadius: wp(1.5),
    borderWidth: 2,
    borderColor: ACCENT,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    gap: hp(0.5),
    backgroundColor: ACCENT_LIGHT,
  },
  addSlideBtnText: {
    fontSize: wp(2.5),
    fontWeight: '700',
    color: ACCENT,
  },

  /* Editor */
  editorScroll: { flex: 1 },
  editorContent: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    gap: hp(2),
  },
  slideActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  slideCounter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1.5),
  },
  slideCounterText: {
    fontSize: wp(3.3),
    fontWeight: '600',
    color: ACCENT,
  },
  slideActionBtns: {
    flexDirection: 'row',
    gap: wp(2),
  },
  actionBtn: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(2),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnDisabled: {
    opacity: 0.4,
  },

  /* Slide Canvas */
  slideCanvas: {
    minHeight: hp(40),
    borderRadius: wp(3),
    padding: wp(7),
    borderWidth: 1,
    borderColor: colors.gray200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    position: 'relative',
    overflow: 'hidden',
  },
  slideWatermark: {
    position: 'absolute',
    bottom: hp(1),
    right: wp(3),
    fontSize: wp(5),
    fontWeight: '700',
    color: 'rgba(0,0,0,0.05)',
  },
  slideTitle: {
    fontSize: wp(6),
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: hp(2),
    lineHeight: hp(4),
  },
  slideDivider: {
    height: 2,
    backgroundColor: ACCENT,
    opacity: 0.3,
    marginBottom: hp(2),
    borderRadius: 1,
  },
  slideBody: {
    fontSize: wp(3.8),
    color: colors.gray700,
    lineHeight: hp(3),
    minHeight: hp(18),
  },

  /* Navigation */
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: wp(3),
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
    paddingHorizontal: wp(3),
    paddingVertical: hp(1.2),
    borderRadius: wp(2),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  navBtnDisabled: {
    opacity: 0.4,
  },
  navBtnText: {
    fontSize: wp(3.3),
    fontWeight: '600',
    color: ACCENT,
  },
  navBtnTextDisabled: {
    color: colors.gray300,
  },
  addMidBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(2),
    paddingVertical: hp(1.5),
    borderRadius: wp(2.5),
    backgroundColor: ACCENT,
  },
  addMidBtnText: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: colors.white,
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
  footerInfo: {
    fontSize: wp(3),
    color: colors.gray500,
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
