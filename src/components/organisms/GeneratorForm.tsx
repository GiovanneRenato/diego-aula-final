import { useState, useRef, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";
import { Download, Share2, Palette, Sparkles } from "lucide-react";
import { useFirebase } from "../../FirebaseContext";
import { logEvent } from "firebase/analytics";

export const GeneratorForm = () => {
  const [url, setUrl] = useState("https://google.com");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const { isReady, analytics } = useFirebase();
  const qrRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isReady && analytics) {
      logEvent(analytics, 'generator_view');
    }
  }, [isReady, analytics]);

  const downloadQRCode = () => {
    const canvas = document.querySelector("canvas") as HTMLCanvasElement;
    if (canvas) {
      if (isReady && analytics) {
        logEvent(analytics, 'qr_download', { url, fgColor, bgColor });
      }
      const pngUrl = canvas
        .toDataURL("image/png")
        .replace("image/png", "image/octet-stream");
      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = "qrcode-vibecoding.png";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  return (
    <div className="main-grid grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* Coluna de Configuração (Panel) */}
      <div className="panel space-y-6 p-8 bg-[#18181b]/40 border border-white/5 rounded-[32px] backdrop-blur-[20px] shadow-2xl">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-5 h-5 text-cyan-vibe" />
          <h2 className="text-xl font-medium">Customização</h2>
        </div>

        <Input 
          label="Conteúdo do QR Code" 
          placeholder="Digite o link aqui..." 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <div className="color-controls grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="input-group space-y-2">
            <label className="label block text-[13px] font-semibold text-zinc-500 ml-1 uppercase tracking-[0.5px]">
              <Palette className="w-4 h-4 inline-block mr-1" /> Cor do Código
            </label>
            <div className="color-picker-box flex gap-3 p-[10px] bg-[#09090b]/60 border border-zinc-800 rounded-xl items-center">
              <input 
                type="color" 
                value={fgColor} 
                onChange={(e) => setFgColor(e.target.value)}
                className="color-swatch w-8 h-8 rounded-lg cursor-pointer bg-transparent border border-white/10"
              />
              <span className="text-[14px] font-mono uppercase text-zinc-300">
                {fgColor}
              </span>
            </div>
          </div>

          <div className="input-group space-y-2">
            <label className="label block text-[13px] font-semibold text-zinc-500 ml-1 uppercase tracking-[0.5px]">
               Fundo
            </label>
            <div className="color-picker-box flex gap-3 p-[10px] bg-[#09090b]/60 border border-zinc-800 rounded-xl items-center">
              <input 
                type="color" 
                value={bgColor} 
                onChange={(e) => setBgColor(e.target.value)}
                className="color-swatch w-8 h-8 rounded-lg cursor-pointer bg-transparent border border-white/10"
              />
              <span className="text-[14px] font-mono uppercase text-zinc-300">
                {bgColor}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-4 flex gap-3">
          <Button onClick={downloadQRCode} className="primary-btn flex-1 py-[18px] text-[16px]">
            <Download className="w-5 h-5" /> Baixar QR Code (PNG)
          </Button>
          <Button variant="outline" className="px-4 w-auto">
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Coluna de Preview */}
      <div className="qr-preview-container flex flex-col items-center justify-center space-y-6">
        <div 
          className="qr-card relative group p-10 bg-[linear-gradient(135deg,rgba(6,182,212,0.2),rgba(168,85,247,0.2))] rounded-[40px] border border-white/10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] animate-pulse-glow"
        >
          <div className="status-badge absolute -top-3 right-5 bg-cyan-vibe text-bg text-[10px] font-black px-[10px] py-[4px] rounded-[20px] uppercase tracking-[1px] z-20">
            HD PRO
          </div>

          {/* QR Code Canvas Wrapper */}
          <div className="bg-white p-6 rounded-[20px] shadow-2xl transition-transform duration-500 group-hover:scale-105 relative overflow-hidden">
            {/* Scanning Line Animation */}
            <div className="absolute left-0 right-0 h-[2px] bg-cyan-vibe/50 shadow-[0_0_15px_rgba(6,182,212,0.8)] z-10 animate-scan pointer-events-none" />
            
            <QRCodeCanvas
              value={url || "https://vibecoding.com"}
              size={220}
              fgColor={fgColor}
              bgColor={bgColor}
              level={"H"}
              includeMargin={false}
            />
          </div>
        </div>

        <div className="footer-note text-center space-y-1">
          <p className="text-[13px] font-bold text-zinc-300">Preview em Tempo Real</p>
          <p className="text-[13px] text-zinc-500 opacity-60 max-w-[200px]">As alterações são refletidas instantaneamente.</p>
        </div>
      </div>

    </div>
  );
};
