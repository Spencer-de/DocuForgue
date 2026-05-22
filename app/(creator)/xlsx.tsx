import React, { useState, useRef } from 'react';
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
  ChevronDown,
} from 'lucide-react-native';

const ACCENT = '#16A34A';
const ACCENT_LIGHT = '#F0FDF4';

const COLS = ['A', 'B', 'C', 'D', 'E', 'F'];
const ROW_COUNT = 12;
const COL_W = wp(22);
const ROW_H = hp(5);
const HEADER_W = wp(10);

type CellKey = `${number}-${number}`;
type CellData = Record<CellKey, string>;

function key(row: number, col: number): CellKey {
  return `${row}-${col}`;
}

function colLabel(colIndex: number): string {
  return COLS[colIndex] ?? String.fromCharCode(65 + colIndex);
}

export default function XlsxCreatorScreen() {
  const router = useRouter();
  const [fileName, setFileName] = useState('Untitled Spreadsheet');
  const [cells, setCells] = useState<CellData>({});
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [saved, setSaved] = useState(false);
  const formulaRef = useRef<TextInput>(null);

  const selectedValue = selected ? (cells[key(selected[0], selected[1])] ?? '') : '';
  const cellRef = selected ? `${colLabel(selected[1])}${selected[0] + 1}` : '';

  const setCell = (row: number, col: number, value: string) => {
    setCells((prev) => ({ ...prev, [key(row, col)]: value }));
  };

  const handleFormulaChange = (value: string) => {
    if (!selected) return;
    setCell(selected[0], selected[1], value);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const filledCells = Object.values(cells).filter(Boolean).length;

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
          placeholder="Spreadsheet name"
          placeholderTextColor={colors.gray400}
        />
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: ACCENT_LIGHT }]}>
          <Download size={wp(5)} color={ACCENT} />
        </TouchableOpacity>
      </View>

      {/* Formula Bar */}
      <View style={styles.formulaBar}>
        <View style={styles.cellRefBox}>
          <Text style={styles.cellRefText}>{cellRef || '—'}</Text>
          <ChevronDown size={wp(3.5)} color={colors.gray400} />
        </View>
        <View style={styles.formulaBarDivider} />
        <TextInput
          ref={formulaRef}
          style={styles.formulaInput}
          value={selectedValue}
          onChangeText={handleFormulaChange}
          placeholder={selected ? 'Enter value or formula…' : 'Select a cell to edit'}
          placeholderTextColor={colors.gray400}
          editable={!!selected}
        />
      </View>

      {/* Grid */}
      <ScrollView style={styles.gridScroll} showsVerticalScrollIndicator={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View>
            {/* Column Headers */}
            <View style={styles.colHeaderRow}>
              <View style={[styles.rowHeader, styles.cornerCell]} />
              {COLS.map((col, ci) => (
                <View key={col} style={[styles.colHeader, { width: COL_W }]}>
                  <Text style={styles.colHeaderText}>{col}</Text>
                </View>
              ))}
            </View>

            {/* Data Rows */}
            {Array.from({ length: ROW_COUNT }, (_, ri) => (
              <View key={ri} style={[styles.dataRow, ri % 2 === 0 && styles.dataRowAlt]}>
                {/* Row Number */}
                <View style={[styles.rowHeader, { height: ROW_H }]}>
                  <Text style={styles.rowHeaderText}>{ri + 1}</Text>
                </View>

                {/* Cells */}
                {COLS.map((_, ci) => {
                  const isSelected =
                    selected !== null && selected[0] === ri && selected[1] === ci;
                  const value = cells[key(ri, ci)] ?? '';
                  return (
                    <TouchableOpacity
                      key={ci}
                      style={[
                        styles.cell,
                        { width: COL_W, height: ROW_H },
                        isSelected && styles.cellSelected,
                      ]}
                      onPress={() => {
                        setSelected([ri, ci]);
                        formulaRef.current?.focus();
                      }}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[styles.cellText, isSelected && styles.cellTextSelected]}
                        numberOfLines={1}
                      >
                        {value}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>
        </ScrollView>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerStats}>
          <Text style={styles.stat}>{filledCells} cell{filledCells !== 1 ? 's' : ''} filled</Text>
          {selected && (
            <>
              <Text style={styles.statDot}>•</Text>
              <Text style={[styles.stat, { color: ACCENT }]}>{cellRef} selected</Text>
            </>
          )}
        </View>
        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: saved ? '#2563EB' : ACCENT }]}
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

  /* Formula Bar */
  formulaBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
    height: hp(5.5),
  },
  cellRefBox: {
    flexDirection: 'row',
    alignItems: 'center',
    width: wp(18),
    paddingHorizontal: wp(3),
    gap: wp(1),
    borderRightWidth: 1,
    borderRightColor: colors.gray200,
  },
  cellRefText: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: ACCENT,
    flex: 1,
  },
  formulaBarDivider: {
    width: 1,
    height: '60%',
    backgroundColor: colors.gray200,
    marginHorizontal: wp(2),
  },
  formulaInput: {
    flex: 1,
    fontSize: wp(3.5),
    color: colors.gray900,
    paddingRight: wp(4),
  },

  /* Grid */
  gridScroll: { flex: 1 },
  colHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  cornerCell: {
    backgroundColor: '#E2E8F0',
    borderRightWidth: 1,
    borderRightColor: colors.gray300,
  },
  colHeader: {
    height: hp(4),
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: colors.gray200,
  },
  colHeaderText: {
    fontSize: wp(3.2),
    fontWeight: '700',
    color: colors.gray600,
  },
  dataRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  dataRowAlt: {
    backgroundColor: '#FAFAFA',
  },
  rowHeader: {
    width: HEADER_W,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRightWidth: 1,
    borderRightColor: colors.gray300,
  },
  rowHeaderText: {
    fontSize: wp(2.8),
    fontWeight: '600',
    color: colors.gray500,
  },
  cell: {
    justifyContent: 'center',
    paddingHorizontal: wp(2),
    borderRightWidth: 1,
    borderRightColor: colors.gray100,
  },
  cellSelected: {
    backgroundColor: ACCENT_LIGHT,
    borderWidth: 2,
    borderColor: ACCENT,
  },
  cellText: {
    fontSize: wp(3.2),
    color: colors.gray900,
  },
  cellTextSelected: {
    color: ACCENT,
    fontWeight: '600',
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
