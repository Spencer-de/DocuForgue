import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';
import {
  FileText,
  FileArchive,
  Grid3x3,
  Zap,
  AlignLeft,
  LayoutGrid,
  List,
  ChevronRight,
  Plus,
} from 'lucide-react-native';

type FileTypeId = 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'txt';
type Category = 'All' | 'Document' | 'Spreadsheet' | 'Presentation' | 'Text';

const categories: Category[] = ['All', 'Document', 'Spreadsheet', 'Presentation', 'Text'];

const fileTypes = [
  {
    id: 'pdf' as FileTypeId,
    label: 'PDF Document',
    icon: FileArchive,
    description: 'Create and design professional PDFs',
    color: '#EF4444',
    bg: '#FEF2F2',
    category: 'Document' as Category,
    extension: 'PDF',
  },
  {
    id: 'docx' as FileTypeId,
    label: 'Word Document',
    icon: FileText,
    description: 'Write and format rich documents',
    color: colors.primary,
    bg: colors.primaryLight,
    category: 'Document' as Category,
    extension: 'DOCX',
  },
  {
    id: 'xlsx' as FileTypeId,
    label: 'Excel Sheet',
    icon: Grid3x3,
    description: 'Build spreadsheets and charts',
    color: '#16A34A',
    bg: '#F0FDF4',
    category: 'Spreadsheet' as Category,
    extension: 'XLSX',
  },
  {
    id: 'pptx' as FileTypeId,
    label: 'PowerPoint',
    icon: Zap,
    description: 'Design stunning presentations',
    color: '#F97316',
    bg: '#FFF7ED',
    category: 'Presentation' as Category,
    extension: 'PPTX',
  },
  {
    id: 'txt' as FileTypeId,
    label: 'Text / Markdown',
    icon: AlignLeft,
    description: 'Write plain text or markdown',
    color: '#6B7280',
    bg: '#F9FAFB',
    category: 'Text' as Category,
    extension: 'TXT',
  },
];

export default function CreateScreen() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered = fileTypes.filter(
    (t) => activeCategory === 'All' || t.category === activeCategory
  );

  const handleSelectType = (id: FileTypeId) => {
    router.push(`/(creator)/${id}`);
  };

  const renderGridCard = (type: typeof fileTypes[number]) => {
    const Icon = type.icon;
    return (
      <TouchableOpacity
        key={type.id}
        style={styles.gridCard}
        activeOpacity={0.75}
        onPress={() => handleSelectType(type.id)}
      >
        <View style={[styles.gridIconWrap, { backgroundColor: type.bg }]}>
          <Icon size={wp(7)} color={type.color} />
        </View>
        <View style={[styles.gridBadge, { backgroundColor: type.bg }]}>
          <Text style={[styles.gridBadgeText, { color: type.color }]}>{type.extension}</Text>
        </View>
        <Text style={styles.gridLabel}>{type.label}</Text>
        <Text style={styles.gridDesc} numberOfLines={2}>{type.description}</Text>
        <View style={[styles.gridCta, { backgroundColor: type.color }]}>
          <Plus size={wp(3.5)} color={colors.white} />
          <Text style={styles.gridCtaText}>Create</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderListItem = (type: typeof fileTypes[number]) => {
    const Icon = type.icon;
    return (
      <TouchableOpacity
        key={type.id}
        style={styles.listItem}
        activeOpacity={0.75}
        onPress={() => handleSelectType(type.id)}
      >
        <View style={[styles.listIconWrap, { backgroundColor: type.bg }]}>
          <Icon size={wp(6)} color={type.color} />
        </View>
        <View style={styles.listText}>
          <View style={styles.listLabelRow}>
            <Text style={styles.listLabel}>{type.label}</Text>
            <View style={[styles.listBadge, { backgroundColor: type.bg }]}>
              <Text style={[styles.listBadgeText, { color: type.color }]}>{type.extension}</Text>
            </View>
          </View>
          <Text style={styles.listDesc} numberOfLines={1}>{type.description}</Text>
        </View>
        <ChevronRight size={wp(5)} color={colors.gray300} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.title}>Create New</Text>
          <Text style={styles.subtitle}>Pick a format to get started</Text>
        </View>
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={[styles.toggleBtn, viewMode === 'grid' && styles.toggleBtnActive]}
            onPress={() => setViewMode('grid')}
          >
            <LayoutGrid size={wp(4.5)} color={viewMode === 'grid' ? colors.primary : colors.gray400} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, viewMode === 'list' && styles.toggleBtnActive]}
            onPress={() => setViewMode('list')}
          >
            <List size={wp(4.5)} color={viewMode === 'list' ? colors.primary : colors.gray400} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.filterPill, activeCategory === cat && styles.filterPillActive]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.filterPillText, activeCategory === cat && styles.filterPillTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          viewMode === 'grid' && styles.scrollContentGrid,
        ]}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No formats in this category</Text>
          </View>
        ) : viewMode === 'grid' ? (
          <>
            {filtered.map(renderGridCard)}
            {filtered.length % 2 !== 0 && <View style={styles.gridSpacer} />}
          </>
        ) : (
          filtered.map(renderListItem)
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(6),
    paddingTop: hp(2),
    paddingBottom: hp(1.5),
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  headerText: {
    gap: hp(0.3),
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
  viewToggle: {
    flexDirection: 'row',
    gap: wp(2),
    backgroundColor: colors.gray100,
    borderRadius: wp(2),
    padding: wp(1),
  },
  toggleBtn: {
    padding: wp(2),
    borderRadius: wp(1.5),
  },
  toggleBtnActive: {
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },

  /* Filters */
  filterScroll: {
    maxHeight: hp(7),
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  filterContent: {
    paddingHorizontal: wp(6),
    paddingVertical: hp(1.5),
    gap: wp(2),
    alignItems: 'center',
  },
  filterPill: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(0.8),
    borderRadius: wp(5),
    borderWidth: 1,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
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

  /* Scroll */
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(2.5),
    gap: hp(1.5),
  },
  scrollContentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp(3),
  },

  /* Grid Cards */
  gridCard: {
    width: (wp(100) - wp(10) - wp(3)) / 2,
    backgroundColor: colors.white,
    borderRadius: wp(4),
    padding: wp(4),
    borderWidth: 1,
    borderColor: colors.gray100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
    gap: hp(1),
  },
  gridIconWrap: {
    width: wp(13),
    height: wp(13),
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(0.5),
  },
  gridBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.4),
    borderRadius: wp(1.5),
  },
  gridBadgeText: {
    fontSize: wp(2.5),
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  gridLabel: {
    fontSize: wp(3.8),
    fontWeight: '700',
    color: colors.gray900,
  },
  gridDesc: {
    fontSize: wp(3),
    color: colors.gray500,
    lineHeight: hp(2.2),
  },
  gridCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(1.5),
    paddingVertical: hp(1),
    borderRadius: wp(2),
    marginTop: hp(0.5),
  },
  gridCtaText: {
    fontSize: wp(3.3),
    fontWeight: '700',
    color: colors.white,
  },
  gridSpacer: {
    width: (wp(100) - wp(10) - wp(3)) / 2,
  },

  /* List Items */
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(4),
    backgroundColor: colors.white,
    borderRadius: wp(3.5),
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    borderWidth: 1,
    borderColor: colors.gray100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  listIconWrap: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
  },
  listText: {
    flex: 1,
    gap: hp(0.5),
  },
  listLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  listLabel: {
    fontSize: wp(3.8),
    fontWeight: '700',
    color: colors.gray900,
  },
  listBadge: {
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.3),
    borderRadius: wp(1),
  },
  listBadgeText: {
    fontSize: wp(2.5),
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  listDesc: {
    fontSize: wp(3.2),
    color: colors.gray500,
  },

  /* Empty */
  empty: {
    paddingVertical: hp(8),
    alignItems: 'center',
  },
  emptyText: {
    fontSize: wp(3.5),
    color: colors.gray400,
  },
});
