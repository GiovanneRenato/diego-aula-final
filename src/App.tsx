/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MainLayout } from "./components/templates/MainLayout";
import { GeneratorForm } from "./components/organisms/GeneratorForm";

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-cyan-500/30 relative">
      {/* Background Visual "Vibe" - Atmospheric Recipe */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] h-[40%] w-[40%] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute top-[60%] -right-[5%] h-[50%] w-[50%] rounded-full bg-purple-500/10 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[60%] w-[60%] rounded-full bg-blue-500/5 blur-[150px]" />
      </div>

      <MainLayout>
        <section className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Transforme links em <span className="text-cyan-500">experiências visuais.</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              Crie QRCodes limpos, modernos e de alta resolução em segundos.
            </p>
          </div>

          <GeneratorForm />
        </section>
      </MainLayout>
    </div>
  );
}
