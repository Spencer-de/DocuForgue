import { create } from 'zustand';

export interface FileItem {
  id: string;
  name: string;
  type: 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'txt' | 'image' | 'other';
  size: number;
  createdAt: Date;
  updatedAt: Date;
  path: string;
}

interface FileStore {
  files: FileItem[];
  recentFiles: FileItem[];
  sortBy: 'date' | 'name' | 'size' | 'type';
  filterType: 'all' | 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'image' | 'txt';
  searchQuery: string;

  addFile: (file: FileItem) => void;
  deleteFile: (id: string) => void;
  renameFile: (id: string, newName: string) => void;
  setFiles: (files: FileItem[]) => void;
  setSortBy: (sortBy: 'date' | 'name' | 'size' | 'type') => void;
  setFilterType: (filterType: 'all' | 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'image' | 'txt') => void;
  setSearchQuery: (query: string) => void;
}

export const useFileStore = create<FileStore>((set) => ({
  files: [],
  recentFiles: [],
  sortBy: 'date',
  filterType: 'all',
  searchQuery: '',

  addFile: (file) =>
    set((state) => ({
      files: [file, ...state.files],
      recentFiles: [file, ...state.recentFiles].slice(0, 5),
    })),

  deleteFile: (id) =>
    set((state) => ({
      files: state.files.filter((f) => f.id !== id),
      recentFiles: state.recentFiles.filter((f) => f.id !== id),
    })),

  renameFile: (id, newName) =>
    set((state) => ({
      files: state.files.map((f) => (f.id === id ? { ...f, name: newName } : f)),
      recentFiles: state.recentFiles.map((f) => (f.id === id ? { ...f, name: newName } : f)),
    })),

  setFiles: (files) => set({ files }),
  setSortBy: (sortBy) => set({ sortBy }),
  setFilterType: (filterType) => set({ filterType }),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
