/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from './components/Hero';
import { About } from './components/About';
import { Philosophy } from './components/Philosophy';
import { Curriculum } from './components/Curriculum';
import { SignUp } from './components/SignUp';
import { Logo } from './components/Logo';
import { FirebaseProvider, useFirebase } from './components/FirebaseProvider';

function Navigation() {
  const { user, signIn, logOut } = useFirebase();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#050505]/90 backdrop-blur-md border-b border-[#C5A059]/20 px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <Logo className="w-10 h-10" />
        <span className="font-cinzel font-bold text-xl tracking-widest text-[#C5A059] hidden sm:inline-block">NIA SPORTS ACADEMY</span>
      </div>
      <div className="hidden md:flex items-center gap-8 font-montserrat text-sm tracking-wider">
        <a href="#about" className="hover:text-[#FF2D55] transition-colors">VISION</a>
        <a href="#philosophy" className="hover:text-[#FF2D55] transition-colors">PHILOSOPHY</a>
        <a href="#curriculum" className="hover:text-[#FF2D55] transition-colors">CURRICULUM</a>
        <a href="#signup" className="hover:text-[#FF2D55] transition-colors">APPLY</a>
        {user ? (
          <button onClick={logOut} className="px-4 py-2 border border-[#FF2D55] text-[#FF2D55] hover:bg-[#FF2D55] hover:text-white transition-colors rounded-sm">
            SIGN OUT
          </button>
        ) : (
          <button onClick={signIn} className="px-4 py-2 bg-[#C5A059] text-black hover:bg-[#b08d4a] transition-colors rounded-sm font-bold">
            SIGN IN
          </button>
        )}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <FirebaseProvider>
      <div className="min-h-screen bg-[#050505] text-white relative overflow-x-hidden">
        {/* Crimson Red Touchlines */}
        <div className="fixed left-0 top-0 bottom-0 w-[2px] bg-[#FF2D55] z-50"></div>
        <div className="fixed right-0 top-0 bottom-0 w-[2px] bg-[#FF2D55] z-50"></div>

        <Navigation />

        <main className="pt-20">
          <Hero />
          <About />
          <Philosophy />
          <Curriculum />
          <SignUp />
        </main>
        
        <footer className="bg-[#0A1128] border-t border-[#C5A059]/20 py-12 text-center">
          <Logo className="w-16 h-16 mx-auto mb-6" />
          <p className="font-cinzel text-[#C5A059] text-lg mb-2">NIA SPORTS ACADEMY</p>
          <p className="font-montserrat text-sm text-gray-400">EST. 2020 • BRUSSELS, BELGIUM 🇧🇪</p>
          <p className="font-montserrat text-xs text-gray-500 mt-8">© 2026 NIA Sports Academy. All rights reserved.</p>
        </footer>
      </div>
    </FirebaseProvider>
  );
}
