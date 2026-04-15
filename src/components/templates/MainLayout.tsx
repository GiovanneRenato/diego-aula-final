import React from 'react';
import { QrCode, Github } from 'lucide-react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="flex items-center justify-between py-8 border-b border-zinc-800/50">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-cyan-500 p-2 rounded-xl transition-transform group-hover:rotate-12">
            <QrCode className="w-6 h-6 text-black" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            QR<span className="text-cyan-500">Vibe</span>
          </h1>
        </div>
        
        <nav className="flex items-center gap-6">
          <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Histórico</a>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <Github className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" />
          </a>
        </nav>
      </header>

      {/* Content Area */}
      <div className="flex-1 py-10">
        {children}
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-500 text-xs border-t border-zinc-800/50">
        © {new Date().getFullYear()} QRVibe Gen - Prototipagem Rápida.
      </footer>
    </div>
  );
};
