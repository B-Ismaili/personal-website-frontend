import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Profile, Project, Service, Skill, Experience, Theme, Toast } from '../types';

interface AppState {
  // Data
  profile: Profile | null;
  projects: Project[];
  services: Service[];
  skills: Skill[];
  experiences: Experience[];
  
  // UI State
  theme: Theme;
  isLoading: boolean;
  error: string | null;
  
  // Notifications
  toasts: Toast[];
  
  // Actions
  setProfile: (profile: Profile | null) => void;
  setProjects: (projects: Project[]) => void;
  setServices: (services: Service[]) => void;
  setSkills: (skills: Skill[]) => void;
  setExperiences: (experiences: Experience[]) => void;
  setTheme: (theme: Theme) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Toast actions
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
  
  // Reset
  reset: () => void;
}

const useStore = create<AppState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        profile: null,
        projects: [],
        services: [],
        skills: [],
        experiences: [],
        theme: 'light',
        isLoading: false,
        error: null,
        toasts: [],
        
        // Actions
        setProfile: (profile) => set({ profile }),
        setProjects: (projects) => set({ projects }),
        setServices: (services) => set({ services }),
        setSkills: (skills) => set({ skills }),
        setExperiences: (experiences) => set({ experiences }),
        setTheme: (theme) => set({ theme }),
        setLoading: (isLoading) => set({ isLoading }),
        setError: (error) => set({ error }),
        
        // Toast actions
        addToast: (toast) => {
          const id = Math.random().toString(36).substr(2, 9);
          const newToast = { ...toast, id };
          set((state) => ({ toasts: [...state.toasts, newToast] }));
          
          // Auto remove toast after duration
          const duration = toast.duration || 5000;
          setTimeout(() => {
            get().removeToast(id);
          }, duration);
        },
        
        removeToast: (id) => {
          set((state) => ({
            toasts: state.toasts.filter((toast) => toast.id !== id)
          }));
        },
        
        clearToasts: () => set({ toasts: [] }),
        
        // Reset
        reset: () => set({
          profile: null,
          projects: [],
          services: [],
          skills: [],
          experiences: [],
          theme: 'light',
          isLoading: false,
          error: null,
          toasts: []
        })
      }),
      {
        name: 'app-storage',
        partialize: (state) => ({
          theme: state.theme,
          profile: state.profile
        })
      }
    ),
    {
      name: 'app-store'
    }
  )
);

export default useStore;

