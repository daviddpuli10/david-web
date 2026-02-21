import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type SectionVisibility = {
  // Landing page sections (used on /)
  hero: boolean;
  featuredWork: boolean;
  equityResearch: boolean;
  financialTools: boolean;
  insights: boolean; // Renamed from blog
  // Note: expertise, stats, projects, and cta were replaced by a single "ContentPreviews" section.
  
  // Content sections (now on separate routes: /cv, /portfolio, etc.)
  // Kept for backwards compatibility and potential future use
  cv: boolean;
  portfolio: boolean;
  proyectos: boolean;
  contactar: boolean;
};

type UIStore = {
  sectionVisibility: SectionVisibility;
  toggleSection: (section: keyof SectionVisibility) => void;
  resetSections: () => void;
};

const defaultVisibility: SectionVisibility = {
  hero: true,
  featuredWork: true,
  equityResearch: true,
  financialTools: true,
  insights: true, // Renamed from blog
  cv: true,
  portfolio: true,
  proyectos: true,
  contactar: true,
};

export const useUIStore = create<UIStore>()(
  persist(
    (set, get) => ({
      sectionVisibility: defaultVisibility,
      toggleSection: (section: keyof SectionVisibility) => {
        // Ensure only allowed keys are toggled
        if (section in defaultVisibility) {
          set({
            sectionVisibility: {
              ...get().sectionVisibility,
              [section]: !get().sectionVisibility[section],
            },
          });
        }
      },
      resetSections: () => {
        set({ sectionVisibility: defaultVisibility });
      },
    }),
    {
      name: "ui-settings-storage",
      storage: createJSONStorage(() => localStorage),
      // Deep merge: any keys missing from an old persisted snapshot
      // fall back to their defaults instead of being undefined (falsy).
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<UIStore>;
        return {
          ...currentState,
          sectionVisibility: {
            ...defaultVisibility,
            ...persisted?.sectionVisibility,
          },
        };
      },
      // Only persist keys defined in the current SectionVisibility
      partialize: (state) => ({
        sectionVisibility: Object.keys(defaultVisibility).reduce((acc, key) => {
          if (key in state.sectionVisibility) {
            acc[key as keyof SectionVisibility] = state.sectionVisibility[key as keyof SectionVisibility];
          }
          return acc;
        }, {} as Partial<SectionVisibility>),
      }),
    }
  )
);
