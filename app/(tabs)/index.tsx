import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFileStore } from '@/store/fileStore';
import { colors } from '@/theme/colors';
import { EmptyState } from '@/components/EmptyState';
import { FileIcon } from '@/components/FileIcon';
import { Search, LayoutGrid, List, Bell, SlidersHorizontal } from 'lucide-react-native';
import type { FileItem } from '@/store/fileStore';

const typeMeta: Record<string, { color: string; bg: string }> = {
  pdf:   { color: '#EF4444', bg: '#FEF2F2' },
  docx:  { color: '#2563EB', bg: '#EFF6FF' },
  xlsx:  { color: '#16A34A', bg: '#F0FDF4' },
  pptx:  { color: '#F97316', bg: '#FFF7ED' },
  txt:   { color: '#6B7280', bg: '#F9FAFB' },
  image: { color: '#8B5CF6', bg: '#F5F3FF' },
};

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function HomeScreen() {
  const { files, searchQuery, setSearchQuery } = useFileStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'size' | 'type'>('date');

  const filtered = files.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'name': return a.name.localeCompare(b.name);
      case 'size': return b.size - a.size;
      case 'type': return a.type.localeCompare(b.type);
      default:     return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const renderListItem = ({ item }: { item: FileItem }) => {
    const meta = typeMeta[item.type] ?? { color: colors.gray500, bg: colors.gray100 };
    return (
      <TouchableOpacity style={styles.listItem} activeOpacity={0.75}>
        <View style={[styles.listIconWrap, { backgroundColor: meta.bg }]}>
          <FileIcon type={item.type} size={22} />
        </View>
        <View style={styles.listText}>
          <Text style={styles.listName} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.listMeta}>
            {(item.size / 1024).toFixed(1)} KB • {formatDate(item.createdAt)}
          </Text>
        </View>
        <View style={[styles.typeBadge, { backgroundColor: meta.bg }]}>
          <Text style={[styles.typeBadgeText, { color: meta.color }]}>
            {item.type.toUpperCase()}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderGridItem = ({ item }: { item: FileItem }) => {
    const meta = typeMeta[item.type] ?? { color: colors.gray500, bg: colors.gray100 };
    return (
      <TouchableOpacity style={styles.gridItem} activeOpacity={0.75}>
        <View style={[styles.gridIconWrap, { backgroundColor: meta.bg }]}>
          <FileIcon type={item.type} size={28} />
        </View>
        <View style={[styles.gridTypeBadge, { backgroundColor: meta.bg }]}>
          <Text style={[styles.gridTypeBadgeText, { color: meta.color }]}>
            {item.type.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.gridName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.gridDate}>{formatDate(item.createdAt)}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Files</Text>
          <Text style={styles.subtitle}>{sorted.length} document{sorted.length !== 1 ? 's' : ''}</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Bell size={wp(5.5)} color={colors.gray600} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <Search size={wp(4.5)} color={colors.gray400} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search files..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.gray400}
          />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <SlidersHorizontal size={wp(4.5)} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Sort + View Toggle */}
      <View style={styles.controlsRow}>
        <View style={styles.sortPills}>
          {(['date', 'name', 'size', 'type'] as const).map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.sortPill, sortBy === s && styles.sortPillActive]}
              onPress={() => setSortBy(s)}
            >
              <Text style={[styles.sortPillText, sortBy === s && styles.sortPillTextActive]}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={[styles.toggleBtn, viewMode === 'grid' && styles.toggleBtnActive]}
            onPress={() => setViewMode('grid')}
          >
            <LayoutGrid size={wp(4)} color={viewMode === 'grid' ? colors.primary : colors.gray400} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, viewMode === 'list' && styles.toggleBtnActive]}
            onPress={() => setViewMode('list')}
          >
            <List size={wp(4)} color={viewMode === 'list' ? colors.primary : colors.gray400} />
          </TouchableOpacity>
        </View>
      </View>

      {/* File List */}
      {sorted.length === 0 ? (
        <EmptyState
          title="No files yet"
          description="Create, upload, or convert your first document"
          actionLabel="Get started"
          onAction={() => {}}
        />
      ) : (
        <FlatList
          key={viewMode}
          data={sorted}
          renderItem={viewMode === 'list' ? renderListItem : renderGridItem}
          keyExtractor={(item) => item.id}
          numColumns={viewMode === 'grid' ? 2 : 1}
          contentContainerStyle={viewMode === 'grid' ? styles.gridContent : styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(6),
    paddingTop: hp(2),
    paddingBottom: hp(1.5),
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  title: {
    fontSize: wp(6),
    fontWeight: '700',
    color: colors.gray900,
  },
  subtitle: {
    fontSize: wp(3.2),
    color: colors.gray500,
    marginTop: hp(0.3),
  },
  notifBtn: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* Search */
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
    paddingHorizontal: wp(6),
    paddingVertical: hp(2),
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2.5),
    backgroundColor: colors.gray100,
    borderRadius: wp(3),
    paddingHorizontal: wp(4),
    height: hp(5.5),
  },
  searchInput: {
    flex: 1,
    fontSize: wp(3.5),
    color: colors.gray900,
  },
  filterBtn: {
    width: wp(11),
    height: wp(11),
    borderRadius: wp(3),
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* Controls */
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(6),
    paddingBottom: hp(1.5),
    gap: wp(3),
  },
  sortPills: {
    flex: 1,
    flexDirection: 'row',
    gap: wp(2),
  },
  sortPill: {
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.7),
    borderRadius: wp(4),
    borderWidth: 1,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
  },
  sortPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  sortPillText: {
    fontSize: wp(2.8),
    fontWeight: '600',
    color: colors.gray500,
  },
  sortPillTextActive: {
    color: colors.white,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: colors.gray100,
    borderRadius: wp(2),
    padding: wp(0.8),
    gap: wp(1),
  },
  toggleBtn: {
    padding: wp(1.8),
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

  /* List */
  listContent: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.5),
    gap: hp(1.2),
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3.5),
    paddingVertical: hp(1.8),
    paddingHorizontal: wp(4),
    backgroundColor: colors.white,
    borderRadius: wp(3.5),
    borderWidth: 1,
    borderColor: colors.gray100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  listIconWrap: {
    width: wp(11),
    height: wp(11),
    borderRadius: wp(2.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  listText: {
    flex: 1,
    gap: hp(0.4),
  },
  listName: {
    fontSize: wp(3.6),
    fontWeight: '600',
    color: colors.gray900,
  },
  listMeta: {
    fontSize: wp(3),
    color: colors.gray500,
  },
  typeBadge: {
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.4),
    borderRadius: wp(1.5),
  },
  typeBadgeText: {
    fontSize: wp(2.5),
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  /* Grid */
  gridContent: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    gap: wp(3),
  },
  gridItem: {
    flex: 0.5,
    marginHorizontal: wp(1.5),
    marginBottom: hp(0),
    padding: wp(4),
    backgroundColor: colors.white,
    borderRadius: wp(4),
    borderWidth: 1,
    borderColor: colors.gray100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
    gap: hp(0.8),
  },
  gridIconWrap: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(2.5),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(0.5),
  },
  gridTypeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.3),
    borderRadius: wp(1),
  },
  gridTypeBadgeText: {
    fontSize: wp(2.3),
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  gridName: {
    fontSize: wp(3.4),
    fontWeight: '600',
    color: colors.gray900,
  },
  gridDate: {
    fontSize: wp(2.8),
    color: colors.gray500,
  },
});
