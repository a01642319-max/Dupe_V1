import { create } from 'zustand';
import type { User as AppUser } from '@/types';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

interface AuthState {
  user: AppUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: AppUser) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true, // Empieza en true para evitar parpadeos mientras valida
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

export const initAuthListener = () => {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (firebaseUser) {
      try {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          const appUser: AppUser = {
            uid: firebaseUser.uid,
            email: userData.email || firebaseUser.email || '',
            displayName: userData.displayName || firebaseUser.displayName || 'Usuario',
            photoURL: userData.photoURL || firebaseUser.photoURL || null,
            provider: userData.provider || firebaseUser.providerData[0]?.providerId || 'email',
            role: userData.role || 'agent',
            profileCompleted: userData.profileCompleted || false,
            createdAt: userData.createdAt,
            updatedAt: userData.updatedAt
          };
          useAuthStore.setState({ 
            user: appUser, 
            isAuthenticated: true,
            isLoading: false
          });
        } else {
          // Fallback temporal si el documento todavía no termina su creación
          const appUser: AppUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || 'Usuario',
            photoURL: firebaseUser.photoURL || null,
            provider: firebaseUser.providerData[0]?.providerId || 'email',
            role: 'agent',
            profileCompleted: false,
          };
          useAuthStore.setState({ 
            user: appUser,
            isAuthenticated: true,
            isLoading: false
          });
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        useAuthStore.setState({ user: null, isAuthenticated: false, isLoading: false });
      }
    } else {
      useAuthStore.setState({ user: null, isAuthenticated: false, isLoading: false });
    }
  });
};
