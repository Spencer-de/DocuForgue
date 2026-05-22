import React, { useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';
import { ArrowLeft, Save, Undo2, Redo2, Bold, Italic, Download } from 'lucide-react-native';

export default function DocxCreatorScreen() {
  const router = useRouter();
  const [content, setContent] = useState('');
  const [fileName, setFileName] = useState('Untitled Document');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.gray900} />
        </TouchableOpacity>
        <TextInput
          style={styles.fileNameInput}
          value={fileName}
          onChangeText={setFileName}
          placeholder="Document name"
        />
        <TouchableOpacity>
          <Download size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.toolButton}>
          <Bold size={18} color={colors.gray600} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <Italic size={18} color={colors.gray600} />
        </TouchableOpacity>
        <View style={styles.divider} />
        <TouchableOpacity style={styles.toolButton}>
          <Undo2 size={18} color={colors.gray600} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <Redo2 size={18} color={colors.gray600} />
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.editor}
        placeholder="Start typing..."
        value={content}
        onChangeText={setContent}
        multiline
        placeholderTextColor={colors.gray400}
      />

      <View style={styles.footer}>
        <Text style={styles.stats}>{content.split(/\s+/).length} words</Text>
        <AppButton title="Save" onPress={() => {}} size="sm" />
      </View>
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
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.5),
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    gap: wp(3),
  },
  fileNameInput: {
    flex: 1,
    fontSize: wp(4),
    fontWeight: '600',
    color: colors.gray900,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(5),
    paddingVertical: hp(1),
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    gap: wp(3),
  },
  toolButton: {
    padding: hp(1),
  },
  divider: {
    width: 1,
    height: hp(3),
    backgroundColor: colors.gray200,
    marginHorizontal: wp(2),
  },
  editor: {
    flex: 1,
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    fontSize: wp(4),
    color: colors.gray900,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.5),
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
  },
  stats: {
    fontSize: wp(3),
    color: colors.gray500,
  },
});
