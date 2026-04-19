'use client';

import React, { useState, useRef, ChangeEvent, useEffect } from 'react';
import Image from 'next/image';
import { 
  Upload, 
  Image as ImageIcon, 
  Loader2, 
  Download, 
  RefreshCw, 
  AlertCircle, 
  CheckCircle2, 
  Camera, 
  Settings, 
  Image as GalleryIcon, 
  User as UserIcon, 
  Monitor, 
  Plus, 
  Trash2, 
  Sparkles, 
  Zap, 
  History, 
  Info, 
  ChevronDown, 
  RotateCcw, 
  LayoutGrid, 
  Wind, 
  Home, 
  Users, 
  Columns2, 
  Columns3, 
  Globe, 
  Palette, 
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { STUDIO_PRESETS, StudioPreset } from '@/lib/studio-styles';

// --- Components ---

function Badge({ children, variant = 'blue' }: { children?: React.ReactNode, variant?: 'blue' | 'teal' | 'gold' | 'purple' | 'red' }) {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    teal: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    gold: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    purple: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    red: 'bg-red-500/10 text-red-400 border-red-500/20'
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-[0.15em] border ${colors[variant]}`}>
      {children}
    </span>
  );
}

function ImageUpload({ 
  label, 
  required, 
  image, 
  setImage, 
  id,
  subtext
}: { 
  label: string, 
  required?: boolean, 
  image: string | null, 
  setImage: (img: string | null, file?: File | null) => void,
  id: string,
  subtext: string
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        alert("Studio High-Fidelity limit is 8MB per asset to ensure zero-compression quality.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string, file);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] flex items-center gap-2">
          {label} {required && <span className="text-blue-500">*</span>}
        </label>
        {image && <Badge variant="teal">Ready</Badge>}
      </div>
      
      <motion.div 
        whileHover={{ scale: 1.01, borderColor: 'rgba(59, 130, 246, 0.4)' }}
        whileTap={{ scale: 0.99 }}
        onClick={() => fileInputRef.current?.click()}
        className={`relative glass-card rounded-[2.5rem] p-8 flex flex-col items-center justify-center cursor-pointer transition-all border-2 border-dashed overflow-hidden group ${image ? 'border-blue-500/30' : 'border-white/5'}`}
        style={{ minHeight: '200px' }}
      >
        <AnimatePresence mode="wait">
          {image ? (
            <motion.div 
              key="preview"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 w-full h-full"
            >
              <Image 
                src={image} 
                alt={label} 
                fill
                className="object-cover opacity-30 blur-md scale-110" 
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-studio-dark/60 to-studio-dark" />
              
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 text-center">
                <div className="relative w-full h-[100px] mb-4">
                  <Image 
                    src={image} 
                    alt={label} 
                    fill
                    className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]" 
                    unoptimized
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-white uppercase tracking-[0.2em]">All Set</p>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tight">Tap to replace</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center gap-4 py-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center shadow-inner group-hover:bg-white/10 transition-all duration-500">
                <Upload className="w-6 h-6 text-slate-500" />
              </div>
              <div className="text-center px-4">
                <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest">Input Image</p>
                <p className="text-[9px] text-slate-600 mt-2 uppercase tracking-widest leading-loose max-w-[180px] mx-auto">{subtext}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <input id={id} type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
      </motion.div>
    </div>
  );
}

const ICON_MAP: Record<string, any> = {
  RotateCcw,
  LayoutGrid,
  Wind,
  Home,
  Users,
  GalleryIcon,
  Columns2,
  Columns3,
  Globe,
  Palette,
  User
};

function StyleLibrary({ 
  onSelect, 
  selectedId 
}: { 
  onSelect: (preset: StudioPreset) => void, 
  selectedId: string | null 
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-1">
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] flex items-center gap-2">
          <GalleryIcon className="w-3.5 h-3.5" /> Style Library & Poses
        </label>
        <Badge variant="purple">25 References Synced</Badge>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar snap-x">
        {STUDIO_PRESETS.map((preset: StudioPreset) => {
          const Icon = ICON_MAP[preset.icon] || Sparkles;
          const isActive = selectedId === preset.id;

          return (
            <motion.div
              key={preset.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(preset)}
              className={`flex-shrink-0 w-48 p-6 rounded-[2.5rem] glass-card cursor-pointer border-2 transition-all snap-start preset-card ${isActive ? 'active' : 'border-white/5'}`}
            >
              <div className={`w-12 h-12 rounded-2xl mb-4 flex items-center justify-center preset-icon-container ${isActive ? 'bg-blue-600 text-white shadow-lg' : 'bg-white/5 text-slate-400'}`}>
                <Icon className="w-6 h-6" />
              </div>
              <h4 className={`text-[11px] font-black uppercase tracking-wider mb-2 ${isActive ? 'text-white' : 'text-slate-200'}`}>{preset.name}</h4>
              <p className="text-[9px] text-slate-500 font-bold leading-relaxed line-clamp-2 uppercase tracking-tight">{preset.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// --- Logic Helpers ---

const optimizeImage = async (dataUrl: string, maxWidth = 3072, maxHeight = 3072, quality = 0.95): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.src = dataUrl;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject('Failed to get canvas context');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = (err) => reject(err);
  });
};

const uploadToGCS = async (data: string | Blob | File, filename: string): Promise<{ uri: string, mimeType: string }> => {
  let mime = 'image/jpeg';
  let blob: Blob;

  if (typeof data === 'string') {
    mime = data.split(',')[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const b64 = data.split(',')[1];
    const byteCharacters = atob(b64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    blob = new Blob([byteArray], { type: mime });
  } else {
    blob = data;
    mime = data.type || 'image/jpeg';
  }

  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename, contentType: mime })
  });

  if (!res.ok) throw new Error('Storage initialization failed');

  const { uploadUrl, gcsUri } = await res.json();
  
  const uploadRes = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': mime },
    body: blob
  });

  if (!uploadRes.ok) throw new Error('GCS Binary transfer failed');
  return { uri: gcsUri, mimeType: mime };
};

// --- Page Component ---

export default function Page() {
  // State Initialization with persistence
  const [garments, setGarments] = useState<any[]>([{ id: '1', dressImage: null, dressFile: null, faceImage: null, faceFile: null, gender: 'Woman' }]);
  const [bgImage, setBgImage] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<string>('3:4');
  const [targetResolution, setTargetResolution] = useState<string>('4K');
  const [lightingStyle, setLightingStyle] = useState<string>('Studio Professional');
  const [modelMood, setModelMood] = useState<string>('Elegant');
  const [poseStyle, setPoseStyle] = useState<string>('');
  const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  // Persistence: Load from localStorage
  useEffect(() => {
    setMounted(true);
    try {
      const savedHistory = localStorage.getItem('studio_history');
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory);
        if (Array.isArray(parsed)) setHistory(parsed);
      }
      
      const savedConfig = localStorage.getItem('studio_config');
      if (savedConfig) {
        const config = JSON.parse(savedConfig);
        if (config) {
          setAspectRatio(config.aspectRatio || '3:4');
          setTargetResolution(config.targetResolution || '4K');
          setLightingStyle(config.lightingStyle || 'Studio Professional');
          setModelMood(config.modelMood || 'Elegant');
        }
      }
    } catch (err) {
      console.error("Studio Persistence Load Failure:", err);
      // Clear potentially corrupted storage
      localStorage.removeItem('studio_history');
      localStorage.removeItem('studio_config');
    }
  }, []);

  // Persistence: Save config
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem('studio_config', JSON.stringify({ aspectRatio, targetResolution, lightingStyle, modelMood }));
    } catch (err) {
      console.error("Studio Persistence Save Failure (Config):", err);
    }
  }, [aspectRatio, targetResolution, lightingStyle, modelMood, mounted]);

  // Persistence: Save history
  useEffect(() => {
    if (!mounted) return;
    try {
      if (history.length > 0) {
        localStorage.setItem('studio_history', JSON.stringify(history.slice(0, 10)));
      }
    } catch (err) {
      console.error("Studio Persistence Save Failure (History):", err);
    }
  }, [history, mounted]);

  // Cooldown effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (cooldown !== null && cooldown > 0) {
      timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
    } else if (cooldown === 0) {
      setCooldown(null);
    }
    return () => clearTimeout(timer);
  }, [cooldown]);

  const addGarment = () => {
    if (garments.length < 3) {
      setGarments([...garments, { id: Date.now().toString(), dressImage: null, dressFile: null, faceImage: null, faceFile: null, gender: 'Woman' }]);
    }
  };

  const removeGarment = (id: string) => {
    if (garments.length > 1) setGarments(garments.filter(g => g.id !== id));
  };

  const updateGarment = (id: string, updates: any) => {
    setGarments(garments.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const handleGenerate = async () => {
    if (!garments.some(g => g.dressImage)) {
      setError("Asset Requirement: At least one Garment profile is required.");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      // 1. Parallel Uploads & Optimization
      const garmentUploads = await Promise.all(garments.map(async (g, i) => {
        if (!g.dressImage) return null;
        const [optD, optF] = await Promise.all([optimizeImage(g.dressImage), g.faceImage ? optimizeImage(g.faceImage) : null]);
        const [gcsD, gcsF] = await Promise.all([uploadToGCS(optD, `g_${i}.jpg`), optF ? uploadToGCS(optF, `f_${i}.jpg`) : null]);
        return { dressImage: gcsD, faceImage: gcsF, gender: g.gender };
      }));

      const optBg = bgImage ? await optimizeImage(bgImage) : null;
      const gcsBg = optBg ? await uploadToGCS(optBg, 'bg.jpg') : null;

      // 2. Generation Request
     const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || '';
const response = await fetch(`${backendUrl}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          garments: garmentUploads.filter(g => g !== null),
          bgImage: gcsBg,
          aspectRatio,
          poseStyle: `${poseStyle}. Lighting: ${lightingStyle}. Mood: ${modelMood}.`,
          imageSize: targetResolution
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (response.status === 429) { setCooldown(60); throw new Error("Studio Throttled: Retrying in 60s."); }
        throw new Error(data.error || 'Pipeline Interrupted');
      }

      setGeneratedImage(data.generatedImage);
      setHistory([{ id: Date.now(), url: data.generatedImage, date: new Date().toLocaleTimeString() }, ...history]);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = (url: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = `MS-Studio-Master-${Date.now()}.png`;
    a.click();
  };

  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      {/* --- Luxury Navigation --- */}
      <header className="relative pt-24 pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
             <div className="flex items-center justify-center gap-3">
               <div className="h-px w-8 bg-blue-500/50" />
               <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.5em]">High Fidelity Studio</span>
               <div className="h-px w-8 bg-blue-500/50" />
             </div>
             <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tighter text-white leading-none">
               MS <span className="text-blue-500 italic">PHOTO</span>GRAPHY
             </h1>
             <p className="text-slate-500 text-[11px] font-bold uppercase tracking-[0.4em] max-w-lg mx-auto leading-relaxed">
               Next-Generation Artificial Intelligence Photographic Pipeline
             </p>
          </motion.div>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-8 pb-32 grid grid-cols-1 xl:grid-cols-12 gap-12">
        {/* --- Command Center (Controls) --- */}
        <section className="xl:col-span-4 space-y-10">
          
          {/* Asset Matrix */}
          <div className="space-y-8">
            <AnimatePresence>
              {garments.map((g, i) => (
                <motion.div 
                  key={g.id} 
                  initial={{ opacity: 0, scale: 0.95 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card rounded-[2.5rem] p-8 space-y-8 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 text-[11px] font-black">0{i+1}</div>
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Model Allocation</span>
                    </div>
                    {garments.length > 1 && (
                      <button onClick={() => removeGarment(g.id)} className="p-2 hover:bg-red-500/10 text-slate-600 hover:text-red-400 rounded-xl transition-all"><Trash2 className="w-4 h-4" /></button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-8">
                    <ImageUpload 
                      id={`d-${g.id}`} label={`Dress Photo`} required image={g.dressImage} 
                      setImage={(img, file) => updateGarment(g.id, { dressImage: img, dressFile: file })} 
                      subtext="Upload front-facing dress."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <ImageUpload 
                        id={`f-${g.id}`} label="Face Style" image={g.faceImage} 
                        setImage={(img, file) => updateGarment(g.id, { faceImage: img, faceFile: file })} 
                        subtext="Face reference."
                      />
                      <div className="space-y-4">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] px-1 flex items-center gap-2"><UserIcon className="w-3.5 h-3.5" /> Subject</label>
                        <div className="grid grid-cols-2 gap-2 p-1.5 bg-black/50 rounded-2xl border border-white/5">
                          {['Woman', 'Man', 'Girl', 'Boy'].map(t => (
                            <button key={t} onClick={() => updateGarment(g.id, { gender: t })} className={`py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${g.gender === t ? 'bg-blue-600 shadow-lg text-white' : 'text-slate-600 hover:text-slate-300'}`}>{t}</button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {garments.length < 3 && (
              <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={addGarment} className="w-full py-6 rounded-[2.5rem] border-2 border-dashed border-white/5 hover:border-blue-500/20 hover:bg-blue-500/5 text-slate-600 hover:text-blue-400 transition-all flex items-center justify-center gap-3 text-[11px] font-black uppercase tracking-[0.3em]"><Plus className="w-5 h-5" /> Add Multi-Model</motion.button>
            )}
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

          {/* Style Library Integration */}
          <StyleLibrary 
            selectedId={selectedStyleId}
            onSelect={(preset) => {
              setSelectedStyleId(preset.id);
              setPoseStyle(preset.prompt);
              if (preset.recommendedAspectRatio) {
                setAspectRatio(preset.recommendedAspectRatio);
              }
            }}
          />

          {/* Infrastructure Config */}
          <div className="space-y-8 glass-card rounded-[3rem] p-10">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] px-1 flex items-center gap-2"><Sparkles className="w-4 h-4" /> Studio Direction</label>
              <textarea 
                value={poseStyle} onChange={e => { setPoseStyle(e.target.value); setSelectedStyleId(null); }} 
                placeholder="Describe cinematic pose, lighting mood, or artistic theme..."
                className="w-full bg-black/60 border border-white/5 rounded-[2rem] p-8 text-xs text-slate-300 placeholder:text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition-all min-h-[140px] resize-none leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] px-1 flex items-center gap-2"><Zap className="w-3.5 h-3.5" /> Lighting</label>
                <select value={lightingStyle} onChange={e => setLightingStyle(e.target.value)} className="w-full h-14 px-5 rounded-2xl glass-input text-[10px] font-black uppercase tracking-[0.2em] text-slate-200 cursor-pointer appearance-none shadow-xl">
                  {['Studio Professional', 'Cinematic Rim', 'Golden Hour', 'Noir Shadows', 'Neon Cyber'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] px-1 flex items-center gap-2"><UserIcon className="w-3.5 h-3.5" /> Model Mood</label>
                <select value={modelMood} onChange={e => setModelMood(e.target.value)} className="w-full h-14 px-5 rounded-2xl glass-input text-[10px] font-black uppercase tracking-[0.2em] text-slate-200 cursor-pointer appearance-none shadow-xl">
                  {['Elegant', 'Energetic', 'Serious', 'Mysterious', 'Friendly'].map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] px-1 flex items-center gap-2"><Monitor className="w-3.5 h-3.5" /> Format</label>
                <select value={aspectRatio} onChange={e => setAspectRatio(e.target.value)} className="w-full h-14 px-5 rounded-2xl glass-input text-[10px] font-black uppercase tracking-[0.2em] text-slate-200 cursor-pointer appearance-none shadow-xl">
                  <option value="3:4">Portrait 3:4</option><option value="4:3">Landscape 4:3</option><option value="1:1">Square 1:1</option><option value="9:16">Story 9:16</option>
                </select>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] px-1 flex items-center gap-2"><Zap className="w-3.5 h-3.5" /> Final Quality</label>
                <select value={targetResolution} onChange={e => setTargetResolution(e.target.value)} className="w-full h-14 px-5 rounded-2xl glass-input text-[10px] font-black uppercase tracking-[0.2em] text-slate-200 cursor-pointer appearance-none shadow-xl">
                  <option value="4K">4K RAW</option><option value="2K">2K HQ</option><option value="1K">1K STD</option>
                </select>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} disabled={isGenerating || cooldown !== null} onClick={handleGenerate} 
              className={`w-full py-6 rounded-[2rem] flex items-center justify-center gap-4 text-[11px] font-black uppercase tracking-[0.4em] transition-all shadow-2xl ${isGenerating ? 'bg-slate-900 text-slate-600 cursor-wait' : cooldown !== null ? 'bg-orange-500/20 text-orange-500 border border-orange-500/20 cursor-not-allowed' : 'bg-blue-600 text-white studio-glow hover:bg-blue-500 shadow-[0_20px_60px_-15px_rgba(59,130,246,0.6)]'}`}
            >
              {isGenerating ? <><Loader2 className="w-6 h-6 animate-spin" /><span>Calibrating...</span></> : cooldown !== null ? <><RefreshCw className="w-6 h-6 animate-spin-slow" /><span>Cooling ({cooldown}s)</span></> : <><Camera className="w-6 h-6" /><span>Initiate Shoot</span></>}
            </motion.button>
          </div>
        </section>

        {/* --- Studio Output (Master Rendering) --- */}
        <section className="xl:col-span-8 flex flex-col gap-10">
          <div className="flex items-center justify-between px-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-[1.5rem] bg-blue-500/10 flex items-center justify-center text-blue-500 shadow-inner group"><Monitor className="w-6 h-6 group-hover:scale-110 transition-transform" /></div>
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tighter text-white">Live Monitor</h2>
                <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mt-1">Real-time photographic render preview</p>
              </div>
            </div>
            {generatedImage && <Badge variant="gold">Verified HQ Master</Badge>}
          </div>

          <div className="relative flex-1 min-h-[750px] glass-card rounded-[4rem] border border-white/5 overflow-hidden flex items-center justify-center group/master p-16">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className={`max-w-md w-full p-12 rounded-[3.5rem] ${cooldown !== null ? 'bg-orange-500/10 border-orange-500/20' : 'bg-red-500/10 border-red-500/20'} text-center backdrop-blur-3xl z-30 shadow-2xl space-y-8`}>
                   <div className={`w-24 h-24 rounded-full ${cooldown !== null ? 'bg-orange-500/20' : 'bg-red-500/20'} flex items-center justify-center mx-auto shadow-2xl`}>
                     {cooldown !== null ? <RefreshCw className="w-12 h-12 text-orange-500 animate-spin-slow" /> : <AlertCircle className="w-12 h-12 text-red-500" />}
                   </div>
                   <div className="space-y-4">
                     <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">{cooldown !== null ? 'Quota Throttle' : 'System Exception'}</h3>
                     <p className={`text-[11px] font-bold uppercase tracking-widest leading-relaxed px-4 ${cooldown !== null ? 'text-orange-400' : 'text-red-400'}`}>{error}</p>
                   </div>
                   <button onClick={() => { setError(null); if (cooldown === 0) setCooldown(null); }} className="w-full py-6 rounded-[2rem] bg-white text-black font-black text-[10px] uppercase tracking-[0.3em] transition-all hover:bg-slate-200">Reset System</button>
                </motion.div>
              )}

              {isGenerating ? (
                <motion.div key="loading" className="flex flex-col items-center gap-12 relative z-10">
                  <div className="relative">
                    <div className="w-56 h-56 rounded-full border-[12px] border-white/5 border-t-blue-500 animate-spin-slow shadow-2xl" />
                    <Camera className="w-16 h-16 text-blue-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                  </div>
                  <div className="text-center space-y-4">
                    <h3 className="text-4xl font-black italic tracking-tighter text-white uppercase">Synthesizing <span className="text-slate-600">Assets</span></h3>
                    <p className="text-[10px] text-blue-500 font-black uppercase tracking-[0.5em] animate-pulse">Establishing Vertex Secure Channel</p>
                  </div>
                </motion.div>
              ) : generatedImage ? (
                <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 w-full h-full p-6 group/img">
                  <Image src={generatedImage} alt="Master rendering" fill className="object-contain p-12 drop-shadow-[0_50px_100px_rgba(0,0,0,0.95)]" unoptimized priority />
                  <div className="absolute inset-x-0 bottom-0 p-16 bg-gradient-to-t from-studio-dark/95 via-studio-dark/40 to-transparent flex items-end justify-between translate-y-12 opacity-0 group-hover/img:translate-y-0 group-hover/img:opacity-100 transition-all duration-700">
                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <Badge variant="teal">Ver. 3.1 Flash</Badge>
                        <Badge variant="gold">4K RAW ENABLED</Badge>
                      </div>
                      <div>
                        <p className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none">Studio Master Ready</p>
                        <p className="text-[10px] text-slate-500 font-bold tracking-[0.4em] uppercase mt-4">Certified MS Studio Digital Asset</p>
                      </div>
                    </div>
                    <motion.button whileHover={{ scale: 1.05, y: -4 }} whileTap={{ scale: 0.95 }} onClick={() => handleDownload(generatedImage)} className="bg-white text-black px-16 py-7 rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-[11px] flex items-center gap-4 shadow-2xl transition-all hover:bg-blue-600 hover:text-white"><Download className="w-6 h-6" /> Export Asset</motion.button>
                  </div>
                  <button onClick={() => setGeneratedImage(null)} className="absolute top-12 right-12 w-16 h-16 rounded-[2rem] bg-black/40 text-white border border-white/10 opacity-0 group-hover/img:opacity-100 transition-all hover:bg-white hover:text-black flex items-center justify-center shadow-2xl"><RefreshCw className="w-6 h-6" /></button>
                </motion.div>
              ) : (
                <motion.div key="placeholder" className="flex flex-col items-center gap-12 opacity-10 group-hover/master:opacity-30 transition-all duration-1000">
                  <div className="w-48 h-48 rounded-[3.5rem] bg-white/5 border border-white/5 flex items-center justify-center relative overflow-hidden">
                    <ImageIcon className="w-20 h-20 text-slate-100" />
                    <div className="absolute inset-x-0 bottom-0 h-1.5 bg-blue-500/40 animate-pulse" />
                  </div>
                  <div className="text-center space-y-6">
                    <h3 className="text-4xl font-black text-slate-200 tracking-tighter leading-none uppercase italic">Awaiting Production</h3>
                    <p className="text-[11px] text-slate-500 font-bold tracking-[0.8em] uppercase ml-[0.8em]">Finalize Parameters to Start</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* --- Recent Shoots (History Gallery) --- */}
          <div className="space-y-8 px-2">
             <div className="flex items-center gap-4">
               <History className="w-5 h-5 text-slate-700" />
               <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.4em]">Recent Archives</h3>
               <div className="flex-1 h-px bg-white/5" />
             </div>
             
             <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-6">
               <AnimatePresence>
                 {mounted && history.slice(0, 10).map((item, idx) => (
                   <motion.div 
                     key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} 
                     className="group/hist relative aspect-[3/4] rounded-3xl overflow-hidden glass-card cursor-pointer border-white/5 hover:border-blue-500/40"
                     onClick={() => item.url && setGeneratedImage(item.url)}
                   >
                     {item.url ? (
                       <>
                         <Image src={item.url} alt={`History ${idx}`} fill className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" unoptimized />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                           <p className="text-[8px] font-black text-white uppercase tracking-widest">{item.date}</p>
                           <button onClick={(e) => { e.stopPropagation(); item.url && handleDownload(item.url); }} className="mt-2 py-2 rounded-xl bg-white/10 hover:bg-white text-white hover:text-black transition-all flex items-center justify-center"><Download className="w-3.5 h-3.5" /></button>
                         </div>
                       </>
                     ) : (
                       <div className="w-full h-full flex items-center justify-center bg-white/5">
                         <AlertCircle className="w-4 h-4 text-slate-700" />
                       </div>
                     )}
                   </motion.div>
                 ))}
                 {(mounted ? history.length === 0 : true) && Array.from({ length: 5 }).map((_, i) => (
                   <div key={i} className="aspect-[3/4] rounded-3xl bg-white/[0.02] border border-dashed border-white/5 flex items-center justify-center"><Info className="w-6 h-6 text-slate-800" /></div>
                 ))}
               </AnimatePresence>
             </div>
          </div>
        </section>
      </main>

      {/* Atmospheric Background Layers */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-studio-dark overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[1000px] h-[1000px] bg-blue-600/5 blur-[200px] rounded-full animate-pulse-slow" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-indigo-600/5 blur-[180px] rounded-full animate-pulse" />
        <div className="absolute inset-0 studio-grid opacity-[0.05]" />
      </div>
    </div>
  );
}
