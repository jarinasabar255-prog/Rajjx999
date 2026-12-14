import React, { useRef, useState } from 'react';
import { Palette, Sliders, Image as ImageIcon, Check } from 'lucide-react';
import { PanelPreview } from './components/PanelPreview';
import { CodeInspector } from './components/CodeInspector';
import {
  CSharpFramework,
  PanelFeaturesState,
  PanelStyleConfig,
  PanelTab,
  THEME_PRESETS,
  ThemePresetId,
} from './types/panel';
import { generateWinFormsFiles, generateWpfFiles } from './utils/csharpGenerator';

const INITIAL_FEATURES: PanelFeaturesState = {
  aimbotMaster: true,
  hookAdb: true,
  noRecoil: true,
  noReload: false,
  ignoreKnock: true,
  aimFov: 120,

  espLine: true,
  espBox: true,
  espFillBox: false,
  espName: true,
  espHealth: true,
  espSkeleton: true,
  espMiniMap: true,
  streamerMode: false,

  spinbotEnabled: false,
  spinbotSpeed: 45,
  flyHack: false,
  enemyPull: false,
  fastFireEnabled: true,
  fastFireRate: 2.2,
};

const INITIAL_STYLE: PanelStyleConfig = {
  brandPrefix: 'Rajjx999',
  brandHighlight: 'Panel',
  subtitle: 'Internal Control Suite · C# Edition',
  footerTagline: 'Clean UI · Precision Controls',
  themeId: 'violet-cyan',
  cornerRadius: 22,
  glowIntensity: 65,
  compactMode: false,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<PanelTab>('aim');
  const [features, setFeatures] = useState<PanelFeaturesState>(INITIAL_FEATURES);
  const [styleConfig, setStyleConfig] = useState<PanelStyleConfig>(INITIAL_STYLE);
  const [framework, setFramework] = useState<CSharpFramework>('winforms');
  const [panelStatusActive, setPanelStatusActive] = useState(false);
  const [showReferenceImage, setShowReferenceImage] = useState(false);
  const [headerCopied, setHeaderCopied] = useState(false);

  const customizerRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);

  const handleUpdateFeature = <K extends keyof PanelFeaturesState>(
    key: K,
    value: PanelFeaturesState[K]
  ) => {
    setFeatures((prev) => ({ ...prev, [key]: value }));
  };

  const handleUpdateStyle = <K extends keyof PanelStyleConfig>(
    key: K,
    value: PanelStyleConfig[K]
  ) => {
    setStyleConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetDefaults = () => {
    setFeatures(INITIAL_FEATURES);
    setPanelStatusActive(false);
  };

  const handleQuickCopyAll = async () => {
    const files =
      framework === 'winforms'
        ? generateWinFormsFiles(styleConfig, features)
        : generateWpfFiles(styleConfig, features);
    try {
      await navigator.clipboard.writeText(files[0].code);
      setHeaderCopied(true);
      setTimeout(() => setHeaderCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#090B12] text-slate-100 flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="border-b border-slate-800/80 bg-[#090B12]/95 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-[1380px] mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            NeonPanel Studio
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <button
              type="button"
              onClick={() => setActiveTab('aim')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Aim Tab
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('visuals')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Visuals Tab
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('brutal')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Brutal Tab
            </button>
            <button
              type="button"
              onClick={() => scrollToSection(codeRef)}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              C# Source
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleQuickCopyAll}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {headerCopied ? 'Copied Main C#' : 'Copy Main C#'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main id="top" className="flex-1 max-w-[1380px] w-full mx-auto px-6 py-8">
        {/* Clean Intro Heading */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-slate-400 mb-1.5 flex items-center gap-2">
              <span>C# WinForms & WPF UI Designer</span>
              <span aria-hidden="true">·</span>
              <span>3-Tab Internal Panel Layout</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              Premium Dark-Neon Panel UI & Custom C# Controls
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setShowReferenceImage((prev) => !prev)}
            className="self-start lg:self-auto px-3.5 py-2 rounded-lg border border-slate-800 bg-[#0D111D] hover:bg-[#13192B] text-xs font-medium text-slate-200 flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ImageIcon className="w-3.5 h-3.5 text-violet-400" />
            <span>{showReferenceImage ? 'Hide Base Drawing' : 'Compare With Base Drawing'}</span>
          </button>
        </div>

        {/* Two-Column Designer Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Panel Preview (+ Optional Base Reference) */}
          <div className="xl:col-span-5 space-y-6">
            <PanelPreview
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              features={features}
              onUpdateFeature={handleUpdateFeature}
              onResetDefaults={handleResetDefaults}
              styleConfig={styleConfig}
              panelStatusActive={panelStatusActive}
              onTogglePanelActive={() => setPanelStatusActive((prev) => !prev)}
              onOpenSettingsFocus={() => scrollToSection(customizerRef)}
            />

            {showReferenceImage && (
              <div className="max-w-[460px] mx-auto rounded-2xl border border-slate-800 bg-[#0C101B] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-slate-200">Your Original Base Concept</span>
                  <span>Reference Style Source</span>
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-black">
                  <img
                    src="/assets/aistudio/Rajjx999_Bot_Neon_Trading_Panel_028b43e5.png"
                    alt="Original Rajjx999 base panel design reference"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Theme Customizer + Live C# Code Export */}
          <div className="xl:col-span-7 space-y-6">
            {/* Theme & Branding Customizer */}
            <section
              ref={customizerRef}
              className="rounded-2xl border border-slate-800 bg-[#0C101B] p-5 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-violet-400" />
                  <h2 className="font-display text-sm font-semibold text-white">
                    Panel Theme & Branding
                  </h2>
                </div>
                <span className="text-xs text-slate-400">
                  Updates preview and C# color palette
                </span>
              </div>

              {/* Palette Presets */}
              <div>
                <div className="text-xs font-medium text-slate-400 mb-2.5">
                  Accent Palette
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(Object.keys(THEME_PRESETS) as ThemePresetId[]).map((presetKey) => {
                    const preset = THEME_PRESETS[presetKey];
                    const selected = styleConfig.themeId === presetKey;
                    return (
                      <button
                        key={presetKey}
                        type="button"
                        onClick={() => handleUpdateStyle('themeId', presetKey)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-violet-500 bg-slate-900'
                            : 'border-slate-800 bg-[#090C16] hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="w-3.5 h-3.5 rounded-full"
                              style={{ backgroundColor: preset.secondary }}
                            />
                            <span
                              className="w-3.5 h-3.5 rounded-full"
                              style={{ backgroundColor: preset.primary }}
                            />
                          </div>
                          {selected && <Check className="w-3.5 h-3.5 text-violet-400" />}
                        </div>
                        <div className="text-xs font-medium text-slate-200 truncate">
                          {preset.name.split(' (')[0]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Brand Text Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block">
                  <span className="text-xs font-medium text-slate-400 block mb-1.5">
                    Title Prefix
                  </span>
                  <input
                    type="text"
                    value={styleConfig.brandPrefix}
                    onChange={(e) => handleUpdateStyle('brandPrefix', e.target.value)}
                    maxLength={18}
                    className="w-full px-3 py-2 rounded-lg bg-[#080B14] border border-slate-800 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-400 block mb-1.5">
                    Title Accent
                  </span>
                  <input
                    type="text"
                    value={styleConfig.brandHighlight}
                    onChange={(e) => handleUpdateStyle('brandHighlight', e.target.value)}
                    maxLength={14}
                    className="w-full px-3 py-2 rounded-lg bg-[#080B14] border border-slate-800 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-400 block mb-1.5">
                    Subtitle
                  </span>
                  <input
                    type="text"
                    value={styleConfig.subtitle}
                    onChange={(e) => handleUpdateStyle('subtitle', e.target.value)}
                    maxLength={42}
                    className="w-full px-3 py-2 rounded-lg bg-[#080B14] border border-slate-800 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                </label>
              </div>

              {/* Geometry & Glow Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Corner Radius</span>
                    </span>
                    <span className="font-mono tabular-nums text-slate-200">
                      {styleConfig.cornerRadius}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={8}
                    max={28}
                    value={styleConfig.cornerRadius}
                    onChange={(e) =>
                      handleUpdateStyle('cornerRadius', Number(e.target.value))
                    }
                    className="w-full accent-violet-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-400">Ambient Neon Glow</span>
                    <span className="font-mono tabular-nums text-slate-200">
                      {styleConfig.glowIntensity}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={styleConfig.glowIntensity}
                    onChange={(e) =>
                      handleUpdateStyle('glowIntensity', Number(e.target.value))
                    }
                    className="w-full accent-violet-500 cursor-pointer"
                  />
                </div>
              </div>
            </section>

            {/* C# Source Code Output */}
            <section ref={codeRef}>
              <CodeInspector
                framework={framework}
                setFramework={setFramework}
                styleConfig={styleConfig}
                features={features}
              />
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
