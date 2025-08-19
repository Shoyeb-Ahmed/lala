import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Idea, Filters, Language } from '@/lib/types';
import { generateIdeas, generateSurpriseIdeas } from '@/lib/generation';

interface AppState {
  // UI State
  language: Language;
  isLoading: boolean;
  
  // Data
  ideas: Idea[];
  savedIdeas: Idea[];
  filters: Filters;
  
  // Actions
  setLanguage: (language: Language) => void;
  setLoading: (loading: boolean) => void;
  setFilters: (filters: Filters) => void;
  generateNewIdeas: (count?: number) => void;
  generateSurprise: (count?: number) => void;
  saveIdea: (idea: Idea) => void;
  unsaveIdea: (ideaId: string) => void;
  clearIdeas: () => void;
  exportSavedIdeas: () => string;
  importSavedIdeas: (jsonData: string) => boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      language: 'en',
      isLoading: false,
      ideas: [],
      savedIdeas: [],
      filters: {
        domains: [],
        difficulties: [],
        timeframes: [],
        stacks: [],
        constraints: [],
      },

      // Actions
      setLanguage: (language) => set({ language }),
      
      setLoading: (isLoading) => set({ isLoading }),
      
      setFilters: (filters) => set({ filters }),
      
      generateNewIdeas: (count = 5) => {
        const { filters, ideas } = get();
        set({ isLoading: true });
        
        // Simulate async operation
        setTimeout(() => {
          const newIdeas = generateIdeas(filters, count, ideas);
          set({ 
            ideas: newIdeas,
            isLoading: false 
          });
        }, 1000);
      },
      
      generateSurprise: (count = 5) => {
        const { ideas } = get();
        set({ isLoading: true });
        
        setTimeout(() => {
          const surpriseIdeas = generateSurpriseIdeas(count, ideas);
          set({ 
            ideas: surpriseIdeas,
            isLoading: false 
          });
        }, 1000);
      },
      
      saveIdea: (idea) => {
        const { savedIdeas } = get();
        if (!savedIdeas.find(saved => saved.id === idea.id)) {
          set({ savedIdeas: [...savedIdeas, idea] });
        }
      },
      
      unsaveIdea: (ideaId) => {
        const { savedIdeas } = get();
        set({ savedIdeas: savedIdeas.filter(idea => idea.id !== ideaId) });
      },
      
      clearIdeas: () => set({ ideas: [] }),
      
      exportSavedIdeas: () => {
        const { savedIdeas } = get();
        return JSON.stringify(savedIdeas, null, 2);
      },
      
      importSavedIdeas: (jsonData) => {
        try {
          const imported = JSON.parse(jsonData) as Idea[];
          if (Array.isArray(imported)) {
            set({ savedIdeas: imported });
            return true;
          }
        } catch (error) {
          console.error('Failed to import ideas:', error);
        }
        return false;
      },
    }),
    {
      name: 'cse-project-generator',
      partialize: (state) => ({
        language: state.language,
        savedIdeas: state.savedIdeas,
      }),
    }
  )
);