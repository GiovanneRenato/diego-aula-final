import React from 'react';
import { QrCode, Github } from 'lucide-react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="wrapper flex flex-col w-full max-w-7xl mx-auto px-[60px] py-[40px] min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between mb-[40px]">
        <div className="logo flex items-center gap-[10px] text-[22px] font-extrabold tracking-[-0.5px] group cursor-pointer">
          <div className="logo-icon bg-cyan-vibe w-[34px] h-[34px] rounded-[10px] flex items-center justify-center text-bg transition-transform group-hover:rotate-12">
            <QrCode className="w-5 h-5" strokeWidth={3} />
          </div>
          <span className="text-gradient">
            QRVibe
          </span>
        </div>
        
        <nav className="flex items-center gap-[32px] text-[14px] text-zinc-400 font-medium">
          <span className="hover:text-white transition-colors cursor-pointer">Início</span>
          <span className="hover:text-white transition-colors cursor-pointer">Histórico</span>
          <span className="hover:text-white transition-colors cursor-pointer">Templates</span>
          <span className="hover:text-white transition-colors cursor-pointer">API</span>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-white flex items-center gap-2">
            GitHub
          </a>
        </nav>
      </header>

      {/* Content Area */}
      <div className="flex-1">
        {children}
      </div>

      {/* Footer */}
      <footer className="mt-auto pt-[20px] text-center text-zinc-500 text-[12px] border-t border-zinc-800">
        &copy; {new Date().getFullYear()} QRVibe Gen - Professional Rapid Prototyping Ecosystem. Powered by Vibecoding Engine.
      </footer>
    </div>
  );
};
