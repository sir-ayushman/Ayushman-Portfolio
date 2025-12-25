import React, { useState, useRef, useEffect, useMemo } from 'react';
import { geminiService } from '../services/geminiService';

type FilterType = 'none' | 'grayscale' | 'sepia' | 'invert' | 'blur';

const TECH_DATA_STRINGS = [
  "NEURAL_LINK_V8",
  "CORE_SYNC_ESTABLISHED",
  "DIFFRACTION_LOCK: ON",
  "LATENCY: 0.001ms",
  "MODALITY: MULTI",
  "BUFFER_FLOW_OPTIMIZED",
  "ENCRYPT_PASS_AUTH",
  "GEMINI_SYNTH_ACTIVE"
];

const MagicCanvas: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>('none');
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const techBits = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      text: TECH_DATA_STRINGS[i % TECH_DATA_STRINGS.length],
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      depth: 20 + Math.random() * 60,
      opacity: 0.05 + Math.random() * 0.1
    }));
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePos({ 
          x: (e.clientX - rect.left) / rect.width, 
          y: (e.clientY - rect.top) / rect.height 
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) {
        setError("DATA_CAPACITY_EXCEEDED: Max 4MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!selectedImage || !prompt) return;
    setIsProcessing(true);
    setError(null);
    try {
      const mimeType = selectedImage.split(';')[0].split(':')[1];
      const result = await geminiService.editImage(selectedImage, prompt, mimeType);
      if (result) setEditedImage(result);
      else setError("SYNTHESIS_PIPELINE_ERROR.");
    } catch (err) {
      setError("NEURAL_LINK_INTERRUPTED.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <section id="magic-canvas" ref={sectionRef} className="py-60 px-10 bg-black relative overflow-hidden border-t border-white/5">
      {/* Dynamic HUD Layer */}
      <div className="absolute inset-0 pointer-events-none">
        {techBits.map(bit => (
          <div 
            key={bit.id}
            className="absolute font-mono text-[9px] tracking-[0.8em] text-[#d4af37] transition-transform duration-[1.5s] ease-out opacity-20"
            style={{ 
              left: `${bit.x}%`, 
              top: `${bit.y}%`, 
              transform: `translate3d(${(mousePos.x - 0.5) * bit.depth}px, ${(mousePos.y - 0.5) * bit.depth}px, 0)`
            }}
          >
            {bit.text}
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal mb-40 text-center lg:text-left">
          <span className="text-[#d4af37] font-black tracking-[1em] uppercase text-[12px] mb-10 block animate-pulse">Neural Synthesis Hub</span>
          <h2 className="text-8xl md:text-[10vw] font-serif tracking-tighter leading-none mb-12">Magic <br /> <span className="italic opacity-10">Canvas.</span></h2>
          <p className="text-zinc-500 text-2xl md:text-3xl mt-16 max-w-3xl font-light italic opacity-80 leading-relaxed">
            Unleash the <span className="text-white border-b-2 border-[#d4af37]">obsidian power</span> of Gemini Multimodal AI. Descriptions evolve into pure technical artistry.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-32 lg:gap-52 items-start reveal">
          {/* Source Input */}
          <div className="space-y-24">
            <div 
              className="holographic-frame aspect-square bg-zinc-950 rounded-[5rem] border-4 border-white/5 flex flex-col items-center justify-center cursor-pointer transition-all duration-[1s] ease-out hover:border-[#d4af37]/60 overflow-hidden relative shadow-[0_80px_160px_-40px_rgba(0,0,0,1)] group"
              onClick={() => fileInputRef.current?.click()}
              style={{ transform: `rotateY(${(mousePos.x - 0.5) * 20}deg) rotateX(${(mousePos.y - 0.5) * -20}deg)` }}
            >
              {/* Scanline Effect */}
              <div className="absolute inset-0 z-10 pointer-events-none opacity-40 bg-[linear-gradient(transparent_0%,rgba(212,175,55,0.1)_50%,transparent_100%)] bg-[length:100%_4px] animate-[scan_6s_linear_infinite]" />
              
              {selectedImage ? (
                <img src={selectedImage} alt="Input" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-[2s] scale-105" />
              ) : (
                <div className="text-center opacity-40 group-hover:opacity-100 transition-all duration-700 space-y-12">
                  <div className="w-32 h-32 border-2 border-[#d4af37]/30 rounded-full flex items-center justify-center mx-auto transition-all group-hover:scale-125 group-hover:bg-[#d4af37]/10 group-hover:border-[#d4af37]">
                    <svg className="w-14 h-14 text-zinc-600 group-hover:text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                  </div>
                  <p className="text-[12px] font-black tracking-[1em] uppercase text-zinc-600 group-hover:text-white">Ingest Visual Data</p>
                </div>
              )}
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
            </div>

            <div className="space-y-16">
              <textarea 
                placeholder="Describe the desired evolution..."
                className="w-full bg-white/[0.03] border-2 border-white/10 rounded-[4rem] p-16 text-white focus:outline-none focus:border-[#d4af37]/50 transition-all h-64 resize-none text-3xl placeholder:text-zinc-900 backdrop-blur-3xl font-light italic shadow-2xl"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button
                onClick={handleEdit}
                disabled={isProcessing || !selectedImage || !prompt}
                className="w-full bg-[#d4af37] text-black font-black text-[14px] tracking-[0.8em] uppercase py-12 rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_40px_80px_rgba(212,175,55,0.4)] disabled:opacity-20"
              >
                {isProcessing ? 'SYNTHESIZING...' : 'INITIATE METAMORPHOSIS'}
              </button>
            </div>
          </div>

          {/* Synth Output */}
          <div 
            className="aspect-square bg-zinc-950 rounded-[5rem] border-4 border-white/5 flex items-center justify-center relative overflow-hidden shadow-[0_100px_200px_-50px_rgba(0,0,0,1)] group transition-transform duration-[1.5s] ease-out hover:border-[#00f2ff]/30"
            style={{ transform: `translate3d(${(mousePos.x - 0.5) * 40}px, ${(mousePos.y - 0.5) * 40}px, 0)` }}
          >
            {editedImage ? (
              <img src={editedImage} alt="Output" className={`w-full h-full object-cover transition-all duration-[3s] ${isProcessing ? 'blur-3xl opacity-40 scale-125' : 'blur-0 opacity-100 scale-100'}`} />
            ) : (
              <div className="text-center opacity-30 group-hover:opacity-80 transition-all duration-1000 px-12">
                 <p className="text-[14px] font-black uppercase tracking-[1.5em] mb-10">Awaiting Neural Signal</p>
                 <div className="w-48 h-[2px] bg-[#d4af37] mx-auto opacity-40 group-hover:w-64 transition-all duration-1000 shadow-[0_0_20px_#d4af37]"></div>
              </div>
            )}
            
            {isProcessing && (
              <div className="absolute inset-0 bg-black/90 flex items-center justify-center z-30">
                 <div className="text-center">
                    <div className="w-32 h-32 border-4 border-[#d4af37]/20 border-t-[#d4af37] rounded-full animate-spin mx-auto mb-16 shadow-[0_0_60px_rgba(212,175,55,0.5)]"></div>
                    <p className="text-[#d4af37] text-[12px] font-black uppercase tracking-[1.5em] animate-pulse">RECONSTRUCTING NEURAL MESH</p>
                 </div>
              </div>
            )}
            
            <div className="absolute top-16 left-16 text-[10px] font-mono text-[#d4af37]/40 uppercase tracking-[1em] group-hover:opacity-100 transition-opacity">SYS_LAYER_9 // AUTHENTICATED</div>
            <div className="absolute bottom-16 right-16 text-[10px] font-mono text-zinc-900 uppercase tracking-[0.8em]">OBSIDIAN_ENGINE // V.1.0</div>
          </div>
        </div>
        
        {error && (
          <div className="mt-32 reveal flex items-center justify-center gap-12 bg-red-500/10 py-10 rounded-full border-2 border-red-500/30">
            <span className="w-4 h-4 bg-red-500 rounded-full animate-ping"></span>
            <p className="text-red-500 font-black uppercase text-[14px] tracking-[1.2em]">{error}</p>
          </div>
        )}
      </div>
      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  );
};

export default MagicCanvas;