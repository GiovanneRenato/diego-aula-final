import { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";
import { Download, Share2, Palette, Sparkles } from "lucide-react";

export const GeneratorForm = () => {
  const [url, setUrl] = useState("https://google.com");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const qrRef = useRef<HTMLDivElement>(null);

  const downloadQRCode = () => {
    const canvas = document.querySelector("canvas") as HTMLCanvasElement;
    if (canvas) {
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* Coluna de Configuração (7 colunas) */}
      <div className="lg:col-span-7 space-y-6 p-8 bg-zinc-900/40 border border-zinc-800/50 rounded-3xl backdrop-blur-xl shadow-2xl">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-5 h-5 text-cyan-500" />
          <h2 className="text-xl font-medium">Customização</h2>
        </div>

        <Input 
          label="URL ou Texto" 
          placeholder="Digite o link aqui..." 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400 ml-1 flex items-center gap-2">
              <Palette className="w-4 h-4" /> Cor do QR
            </label>
            <div className="flex gap-2 p-2 bg-zinc-900/80 border border-zinc-800 rounded-xl">
              <input 
                type="color" 
                value={fgColor} 
                onChange={(e) => setFgColor(e.target.value)}
                className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"
              />
              <input 
                type="text" 
                value={fgColor} 
                onChange={(e) => setFgColor(e.target.value)}
                className="bg-transparent text-sm w-full outline-none uppercase"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400 ml-1 flex items-center gap-2">
               Fundo
            </label>
            <div className="flex gap-2 p-2 bg-zinc-900/80 border border-zinc-800 rounded-xl">
              <input 
                type="color" 
                value={bgColor} 
                onChange={(e) => setBgColor(e.target.value)}
                className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"
              />
              <input 
                type="text" 
                value={bgColor} 
                onChange={(e) => setBgColor(e.target.value)}
                className="bg-transparent text-sm w-full outline-none uppercase"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 flex gap-3">
          <Button onClick={downloadQRCode} className="flex-1 py-4 text-lg">
            <Download className="w-5 h-5" /> Baixar QR Code
          </Button>
          <Button variant="outline" className="px-4">
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Coluna de Preview (5 colunas) */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-6">
        <div 
          className="relative group p-10 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-[3rem] border border-white/10 backdrop-blur-2xl shadow-[0_0_50px_-12px_rgba(6,182,212,0.5)]"
        >
          {/* QR Code Canvas Wrapper */}
          <div className="bg-white p-6 rounded-[2rem] shadow-2xl transition-transform duration-500 group-hover:scale-105">
            <QRCodeCanvas
              value={url || "https://vibecoding.com"}
              size={250}
              fgColor={fgColor}
              bgColor={bgColor}
              level={"H"} // High error correction
              includeMargin={false}
            />
          </div>
          
          {/* Elementos Decorativos de UI */}
          <div className="absolute -top-4 -right-4 bg-cyan-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
            HD Ready
          </div>
        </div>

        <div className="text-center space-y-1">
          <p className="text-sm font-medium text-zinc-300">Preview em Tempo Real</p>
          <p className="text-xs text-zinc-500 max-w-[200px]">O QR Code é atualizado instantaneamente enquanto você digita.</p>
        </div>
      </div>

    </div>
  );
};
