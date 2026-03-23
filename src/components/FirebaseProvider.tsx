import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db, googleProvider } from '../firebase';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';

interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: string;
  completedModules: number[];
  assessmentAnswers: Record<number, number>;
  milestoneSubmitted: boolean;
  createdAt: any;
}

interface FirebaseContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signIn: () => Promise<void>;
  logOut: () => Promise<void>;
  markModuleComplete: (moduleId: number) => Promise<void>;
  saveAssessmentAnswers: (answers: Record<number, number>) => Promise<void>;
  submitMilestone: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const userRef = doc(db, 'users', currentUser.uid);
        const docSnap = await getDoc(userRef);
        
        if (!docSnap.exists()) {
          const newProfile: UserProfile = {
            uid: currentUser.uid,
            name: currentUser.displayName || 'Unknown',
            email: currentUser.email || '',
            role: 'player',
            completedModules: [],
            assessmentAnswers: {},
            milestoneSubmitted: false,
            createdAt: serverTimestamp(),
          };
          await setDoc(userRef, newProfile);
          setProfile(newProfile);
        } else {
          setProfile(docSnap.data() as UserProfile);
        }

        const unsubProfile = onSnapshot(userRef, (doc) => {
          if (doc.exists()) {
            setProfile(doc.data() as UserProfile);
          }
        });
        
        setLoading(false);
        return () => unsubProfile();
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Error signing in", error);
    }
  };

  const logOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  const markModuleComplete = async (moduleId: number) => {
    if (!user || !profile) return;
    if (profile.completedModules.includes(moduleId)) return;
    
    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, {
      completedModules: [...profile.completedModules, moduleId]
    }, { merge: true });
  };

  const saveAssessmentAnswers = async (answers: Record<number, number>) => {
    if (!user || !profile) return;
    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, {
      assessmentAnswers: answers
    }, { merge: true });
  };

  const submitMilestone = async () => {
    if (!user || !profile) return;
    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, {
      milestoneSubmitted: true
    }, { merge: true });
  };

  return (
    <FirebaseContext.Provider value={{ user, profile, loading, signIn, logOut, markModuleComplete, saveAssessmentAnswers, submitMilestone }}>
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}
