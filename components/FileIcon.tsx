import React from 'react';
import { View } from 'react-native';
import {
  FileText,
  File,
  FileJson,
  FileImage,
  FileArchive,
  Download,
} from 'lucide-react-native';
import { colors } from '@/theme/colors';

interface FileIconProps {
  type: 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'txt' | 'image' | 'other';
  size?: number;
}

export function FileIcon({ type, size = 24 }: FileIconProps) {
  const iconProps = { size, color: colors.primary };

  const iconMap = {
    pdf: <File {...iconProps} color={colors.error} />,
    docx: <FileText {...iconProps} color={colors.primary} />,
    xlsx: <FileJson {...iconProps} color={colors.success} />,
    pptx: <FileArchive {...iconProps} color={colors.accent} />,
    txt: <FileText {...iconProps} color={colors.gray500} />,
    image: <FileImage {...iconProps} color={colors.accent} />,
    other: <Download {...iconProps} color={colors.gray500} />,
  };

  return <View>{iconMap[type]}</View>;
}
