import { create } from 'zustand';

interface EditorStore {
  content: string;
  fileName: string;
  isDirty: boolean;
  isSaving: boolean;
  wordCount: number;
  characterCount: number;
  readingTimeMinutes: number;

  setContent: (content: string) => void;
  setFileName: (name: string) => void;
  setIsDirty: (isDirty: boolean) => void;
  setIsSaving: (isSaving: boolean) => void;
  updateStats: () => void;
  reset: () => void;
}

const calculateStats = (content: string) => {
  const words = content.trim().split(/\s+/).filter((w) => w.length > 0).length;
  const characters = content.length;
  const readingTime = Math.ceil(words / 200);

  return { wordCount: words, characterCount: characters, readingTimeMinutes: readingTime };
};

export const useEditorStore = create<EditorStore>((set) => ({
  content: '',
  fileName: 'Untitled Document',
  isDirty: false,
  isSaving: false,
  wordCount: 0,
  characterCount: 0,
  readingTimeMinutes: 0,

  setContent: (content) => {
    const stats = calculateStats(content);
    set({ content, isDirty: true, ...stats });
  },

  setFileName: (name) => set({ fileName: name }),
  setIsDirty: (isDirty) => set({ isDirty }),
  setIsSaving: (isSaving) => set({ isSaving }),

  updateStats: () =>
    set((state) => ({
      ...calculateStats(state.content),
    })),

  reset: () =>
    set({
      content: '',
      fileName: 'Untitled Document',
      isDirty: false,
      isSaving: false,
      wordCount: 0,
      characterCount: 0,
      readingTimeMinutes: 0,
    }),
}));
