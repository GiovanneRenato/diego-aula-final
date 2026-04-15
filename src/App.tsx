/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MainLayout } from "./components/templates/MainLayout";
import { GeneratorForm } from "./components/organisms/GeneratorForm";
import { FirebaseProvider, useFirebase } from "./FirebaseContext";
import { getValue } from "./firebase";

function AppContent() {
  const { isReady, remoteConfig } = useFirebase();
  const heroTitle = isReady ? getValue(remoteConfig, 'hero_title').asString() : 'Transforme links em experiências visuais.';

  return (
    <div className="min-h-screen bg-bg text-white antialiased selection:bg-cyan-vibe/30 relative">
      {/* Background Visual "Glows" from Elegant Dark theme */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-[radial-gradient(circle,rgba(6,182,212,0.1)_0%,transparent_70%)] blur-[120px]" />
        <div className="absolute bottom-[10%] -right-[5%] w-[45%] h-[45%] bg-[radial-gradient(circle,rgba(168,85,247,0.08)_0%,transparent_70%)] blur-[120px]" />
      </div>

      <MainLayout>
        <section className="space-y-12">
          <div className="hero text-center max-w-2xl mx-auto space-y-3">
            <h1 className="text-[48px] font-extrabold tracking-[-1.5px] leading-[1.1]">
              {heroTitle.split('experiências')[0]}
              <span className="text-gradient">experiências visuais.</span>
            </h1>
            <p className="text-zinc-400 text-lg">
              Crie QR Codes limpos, modernos e de alta resolução em segundos para o seu negócio ou projeto pessoal.
            </p>
          </div>

          <GeneratorForm />
        </section>
      </MainLayout>
    </div>
  );
}

export default function App() {
  return (
    <FirebaseProvider>
      <AppContent />
    </FirebaseProvider>
  );
}
