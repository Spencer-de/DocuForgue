import { create } from 'zustand';

type Theme = 'light' | 'dark' | 'system';

interface SettingsStore {
  theme: Theme;
  defaultExportFormat: 'PDF' | 'DOCX' | 'XLSX' | 'PPTX' | 'TXT';
  defaultSaveLocation: string;
  ocrLanguage: string;
  appLanguage: string;
  notificationsEnabled: boolean;
  emailDigestEnabled: boolean;
  dataShareEnabled: boolean;
  storageUsedMB: number;
  storageLimitMB: number;

  setTheme: (theme: Theme) => void;
  setDefaultExportFormat: (format: 'PDF' | 'DOCX' | 'XLSX' | 'PPTX' | 'TXT') => void;
  setDefaultSaveLocation: (location: string) => void;
  setOcrLanguage: (language: string) => void;
  setAppLanguage: (language: string) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setEmailDigestEnabled: (enabled: boolean) => void;
  setDataShareEnabled: (enabled: boolean) => void;
  setStorageUsage: (used: number, limit: number) => void;
  clearCache: () => void;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  theme: 'system',
  defaultExportFormat: 'PDF',
  defaultSaveLocation: 'Documents',
  ocrLanguage: 'English',
  appLanguage: 'English',
  notificationsEnabled: true,
  emailDigestEnabled: true,
  dataShareEnabled: false,
  storageUsedMB: 0,
  storageLimitMB: 500,

  setTheme: (theme) => set({ theme }),
  setDefaultExportFormat: (format) => set({ defaultExportFormat: format }),
  setDefaultSaveLocation: (location) => set({ defaultSaveLocation: location }),
  setOcrLanguage: (language) => set({ ocrLanguage: language }),
  setAppLanguage: (language) => set({ appLanguage: language }),
  setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
  setEmailDigestEnabled: (enabled) => set({ emailDigestEnabled: enabled }),
  setDataShareEnabled: (enabled) => set({ dataShareEnabled: enabled }),
  setStorageUsage: (used, limit) => set({ storageUsedMB: used, storageLimitMB: limit }),
  clearCache: () => set({ storageUsedMB: 0 }),
}));
