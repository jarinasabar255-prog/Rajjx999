import React from 'react';
import {
  Crosshair,
  Crown,
  Eye,
  Flame,
  Minus,
  Play,
  RotateCcw,
  Settings,
  X,
  Check,
} from 'lucide-react';
import {
  PanelFeaturesState,
  PanelStyleConfig,
  PanelTab,
  THEME_PRESETS,
} from '../types/panel';
import { EspWireframePreview } from './EspWireframePreview';

interface PanelPreviewProps {
  activeTab: PanelTab;
  setActiveTab: (tab: PanelTab) => void;
  features: PanelFeaturesState;
  onUpdateFeature: <K extends keyof PanelFeaturesState>(
    key: K,
    value: PanelFeaturesState[K]
  ) => void;
  onResetDefaults: () => void;
  styleConfig: PanelStyleConfig;
  panelStatusActive: boolean;
  onTogglePanelActive: () => void;
  onOpenSettingsFocus: () => void;
}

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  primaryColor: string;
  secondaryColor: string;
  label: string;
  showOnLabel?: boolean;
}

const NeonToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  primaryColor,
  secondaryColor,
  label,
  showOnLabel = false,
}) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="relative inline-flex items-center shrink-0 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
      style={{
        width: showOnLabel ? '64px' : '46px',
        height: showOnLabel ? '30px' : '24px',
        background: checked
          ? `linear-gradient(135deg, ${secondaryColor}, ${primaryColor})`
          : '#1A2035',
        border: checked ? '1px solid rgba(255,255,255,0.22)' : '1px solid rgba(148,163,184,0.24)',
        boxShadow: checked ? `0 0 14px ${primaryColor}66` : 'inset 0 1px 3px rgba(0,0,0,0.6)',
      }}
    >
      {showOnLabel && (
        <span
          className={`text-[11px] font-bold tracking-wide select-none transition-opacity duration-150 ${
            checked ? 'ml-2.5 text-white opacity-100' : 'ml-auto mr-2 text-slate-400 opacity-90'
          }`}
        >
          {checked ? 'ON' : 'OFF'}
        </span>
      )}
      <span
        className="pointer-events-none inline-block rounded-full bg-white shadow-md transition-transform duration-200"
        style={{
          width: showOnLabel ? '22px' : '18px',
          height: showOnLabel ? '22px' : '18px',
          position: 'absolute',
          left: '3px',
          transform: checked
            ? `translateX(${showOnLabel ? '34px' : '22px'})`
            : 'translateX(0px)',
        }}
      />
    </button>
  );
};

interface NeonCheckboxCardProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  primaryColor: string;
  compact?: boolean;
}

const NeonCheckboxCard: React.FC<NeonCheckboxCardProps> = ({
  label,
  checked,
  onChange,
  primaryColor,
  compact = false,
}) => {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`group flex items-center gap-3 w-full text-left rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
        compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
      }`}
      style={{
        backgroundColor: checked ? 'rgba(255, 255, 255, 0.04)' : '#101526',
        borderColor: checked ? primaryColor : 'rgba(148, 163, 184, 0.16)',
        boxShadow: checked ? `0 0 14px ${primaryColor}22` : 'none',
      }}
    >
      <span
        className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-all duration-150"
        style={{
          backgroundColor: checked ? primaryColor : '#0B0F1D',
          border: checked ? `1px solid ${primaryColor}` : '1px solid rgba(148, 163, 184, 0.35)',
          boxShadow: checked ? `0 0 10px ${primaryColor}70` : 'none',
        }}
      >
        {checked && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
      </span>
      <span
        className={`text-sm font-medium truncate transition-colors ${
          checked ? 'text-white' : 'text-slate-300 group-hover:text-white'
        }`}
      >
        {label}
      </span>
    </button>
  );
};

interface NeonSliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  disabled?: boolean;
  primaryColor: string;
  secondaryColor: string;
  onChange: (value: number) => void;
}

const NeonSliderControl: React.FC<NeonSliderControlProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  disabled = false,
  primaryColor,
  secondaryColor,
  onChange,
}) => {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div
      className={`rounded-xl border px-4 py-3 transition-opacity ${
        disabled ? 'opacity-45 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        backgroundColor: '#101526',
        borderColor: 'rgba(148, 163, 184, 0.16)',
      }}
    >
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-sm font-medium text-slate-200">{label}</span>
        <span
          className="font-mono text-xs font-semibold tabular-nums px-2 py-0.5 rounded"
          style={{
            color: '#F8FAFC',
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
          }}
        >
          {Number.isInteger(step) ? value : value.toFixed(1)}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="neon-slider w-full block"
        style={
          {
            '--slider-accent': primaryColor,
            '--slider-glow': `${primaryColor}99`,
            background: `linear-gradient(90deg, ${secondaryColor} 0%, ${primaryColor} ${percent}%, #1E253D ${percent}%, #1E253D 100%)`,
            borderRadius: '9999px',
            height: '6px',
          } as React.CSSProperties
        }
      />
    </div>
  );
};

export const PanelPreview: React.FC<PanelPreviewProps> = ({
  activeTab,
  setActiveTab,
  features,
  onUpdateFeature,
  onResetDefaults,
  styleConfig,
  panelStatusActive,
  onTogglePanelActive,
  onOpenSettingsFocus,
}) => {
  const theme = THEME_PRESETS[styleConfig.themeId];
  const glowAlpha = Math.round((styleConfig.glowIntensity / 100) * 55)
    .toString(16)
    .padStart(2, '0');

  const tabs: { id: PanelTab; label: string; icon: React.ReactNode }[] = [
    { id: 'aim', label: 'Aim', icon: <Crosshair className="w-4 h-4" /> },
    { id: 'visuals', label: 'Visuals', icon: <Eye className="w-4 h-4" /> },
    { id: 'brutal', label: 'Brutal', icon: <Flame className="w-4 h-4" /> },
  ];

  const activeCount = [
    features.aimbotMaster,
    features.hookAdb,
    features.noRecoil,
    features.noReload,
    features.ignoreKnock,
    features.espLine,
    features.espBox,
    features.espFillBox,
    features.espName,
    features.espHealth,
    features.espSkeleton,
    features.espMiniMap,
    features.streamerMode,
    features.spinbotEnabled,
    features.flyHack,
    features.enemyPull,
    features.fastFireEnabled,
  ].filter(Boolean).length;

  return (
    <div className="w-full max-w-[460px] mx-auto">
      {/* Outer Neon Border Wrapper matching reference form chrome */}
      <div
        className="p-[1.5px] transition-all duration-200"
        style={{
          borderRadius: `${styleConfig.cornerRadius}px`,
          background: `linear-gradient(155deg, ${theme.secondary}CC 0%, ${theme.primary}CC 55%, ${theme.secondary}66 100%)`,
          boxShadow: `0 20px 60px -15px #000000, 0 0 38px ${theme.primary}${glowAlpha}`,
        }}
      >
        <div
          className="overflow-hidden flex flex-col"
          style={{
            borderRadius: `${Math.max(4, styleConfig.cornerRadius - 1.5)}px`,
            background: `radial-gradient(circle at 50% 0%, ${theme.primary}18 0%, ${theme.surfaceBg} 48%)`,
          }}
        >
          {/* Title Bar (WinForms Custom Form Chrome) */}
          <div className="px-5 pt-4 pb-3.5 border-b border-white/[0.06] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}30, ${theme.secondary}20)`,
                  borderColor: `${theme.primary}55`,
                  boxShadow: `0 0 18px ${theme.primary}45`,
                }}
              >
                <Crown className="w-5 h-5" style={{ color: theme.primary }} />
              </div>
              <div className="min-w-0">
                <div className="flex items-baseline gap-1.5 truncate">
                  <span className="font-display text-xl font-extrabold italic tracking-tight text-white truncate">
                    {styleConfig.brandPrefix || 'Rajjx999'}
                  </span>
                  <span
                    className="font-display text-xl font-extrabold italic tracking-tight bg-clip-text text-transparent shrink-0"
                    style={{
                      backgroundImage: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
                    }}
                  >
                    {styleConfig.brandHighlight || 'Panel'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate">
                  {styleConfig.subtitle || 'Internal Control Suite · C# WinForms'}
                </p>
              </div>
            </div>

            {/* Minimize & Close Window Chrome Buttons */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onResetDefaults}
                title="Reset toggles to default"
                aria-label="Reset panel toggles"
                className="w-8 h-8 rounded-lg bg-[#14192C] hover:bg-[#1C233D] border border-white/10 flex items-center justify-center text-slate-300 transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onResetDefaults}
                title="Reset preview state"
                aria-label="Close or reset preview"
                className="w-8 h-8 rounded-lg bg-[#14192C] hover:bg-rose-500/20 hover:text-rose-300 border border-white/10 flex items-center justify-center text-slate-300 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Segmented Tab Bar: Aim / Visuals / Brutal */}
          <div className="px-5 pt-3.5">
            <div
              className="grid grid-cols-3 gap-1.5 p-1 rounded-xl border"
              style={{
                backgroundColor: '#0C1020',
                borderColor: 'rgba(148, 163, 184, 0.14)',
              }}
              role="tablist"
              aria-label="Panel feature tabs"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    style={
                      isActive
                        ? {
                            background: `linear-gradient(135deg, ${theme.secondary}28, ${theme.primary}38)`,
                            color: '#FFFFFF',
                            border: `1px solid ${theme.primary}80`,
                            boxShadow: `0 0 16px ${theme.primary}2E`,
                          }
                        : {
                            color: '#94A3B8',
                            border: '1px solid transparent',
                          }
                    }
                  >
                    <span style={{ color: isActive ? theme.secondary : undefined }}>
                      {tab.icon}
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Viewport Body */}
          <div className="px-5 py-4 space-y-3 min-h-[372px]">
            {activeTab === 'aim' && (
              <div className="space-y-3">
                {/* Master Aimbot Card matching reference image */}
                <div
                  className="rounded-xl border px-4 py-3.5 flex items-center justify-between gap-4 transition-all"
                  style={{
                    background: `linear-gradient(135deg, ${theme.secondary}12 0%, ${theme.cardBg} 100%)`,
                    borderColor: features.aimbotMaster ? theme.secondary : theme.borderSubtle,
                    boxShadow: features.aimbotMaster
                      ? `0 0 22px ${theme.secondary}24`
                      : 'none',
                  }}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${theme.secondary}18`,
                        border: `1px solid ${theme.secondary}55`,
                      }}
                    >
                      <Crosshair className="w-5 h-5" style={{ color: theme.secondary }} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white">Aimbot</div>
                      <div className="text-xs text-slate-400 truncate">
                        Enable / Disable Aim Assist UI
                      </div>
                    </div>
                  </div>
                  <NeonToggleSwitch
                    checked={features.aimbotMaster}
                    onChange={(val) => onUpdateFeature('aimbotMaster', val)}
                    primaryColor={theme.primary}
                    secondaryColor={theme.secondary}
                    label="Aimbot master toggle"
                    showOnLabel
                  />
                </div>

                {/* Hook ADB Toggle Row */}
                <div
                  className="rounded-xl border px-4 py-3 flex items-center justify-between gap-4"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: features.hookAdb
                      ? `${theme.primary}70`
                      : 'rgba(148, 163, 184, 0.16)',
                  }}
                >
                  <div>
                    <div className="text-sm font-semibold text-white">Hook ADB</div>
                    <div className="text-xs text-slate-400">
                      Bridge connection toggle state
                    </div>
                  </div>
                  <NeonToggleSwitch
                    checked={features.hookAdb}
                    onChange={(val) => onUpdateFeature('hookAdb', val)}
                    primaryColor={theme.primary}
                    secondaryColor={theme.secondary}
                    label="Hook ADB toggle"
                  />
                </div>

                {/* Aim Checkboxes Grid */}
                <div
                  className="rounded-xl border p-3.5 space-y-2.5"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: 'rgba(148, 163, 184, 0.16)',
                  }}
                >
                  <div className="flex items-center justify-between text-xs text-slate-400 px-0.5">
                    <span className="font-medium text-slate-300">Weapon & Target Modifiers</span>
                    <span className="font-mono tabular-nums">
                      {[features.noRecoil, features.noReload, features.ignoreKnock].filter(Boolean)
                        .length}
                      /3
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <NeonCheckboxCard
                      label="No Recoil"
                      checked={features.noRecoil}
                      onChange={(val) => onUpdateFeature('noRecoil', val)}
                      primaryColor={theme.primary}
                      compact={styleConfig.compactMode}
                    />
                    <NeonCheckboxCard
                      label="No Reload"
                      checked={features.noReload}
                      onChange={(val) => onUpdateFeature('noReload', val)}
                      primaryColor={theme.primary}
                      compact={styleConfig.compactMode}
                    />
                    <div className="col-span-2">
                      <NeonCheckboxCard
                        label="Ignore Knock"
                        checked={features.ignoreKnock}
                        onChange={(val) => onUpdateFeature('ignoreKnock', val)}
                        primaryColor={theme.primary}
                        compact={styleConfig.compactMode}
                      />
                    </div>
                  </div>
                </div>

                {/* Aim FOV Slider */}
                <NeonSliderControl
                  label="Aim FOV"
                  value={features.aimFov}
                  min={10}
                  max={360}
                  step={5}
                  unit="°"
                  primaryColor={theme.primary}
                  secondaryColor={theme.secondary}
                  onChange={(val) => onUpdateFeature('aimFov', val)}
                />
              </div>
            )}

            {activeTab === 'visuals' && (
              <div className="space-y-3">
                {/* Live Wireframe ESP Visualizer */}
                <EspWireframePreview features={features} theme={theme} />

                {/* 6 ESP Checkboxes */}
                <div className="grid grid-cols-2 gap-2">
                  <NeonCheckboxCard
                    label="ESP Line"
                    checked={features.espLine}
                    onChange={(val) => onUpdateFeature('espLine', val)}
                    primaryColor={theme.primary}
                    compact
                  />
                  <NeonCheckboxCard
                    label="ESP Box"
                    checked={features.espBox}
                    onChange={(val) => onUpdateFeature('espBox', val)}
                    primaryColor={theme.primary}
                    compact
                  />
                  <NeonCheckboxCard
                    label="ESP Fill Box"
                    checked={features.espFillBox}
                    onChange={(val) => onUpdateFeature('espFillBox', val)}
                    primaryColor={theme.primary}
                    compact
                  />
                  <NeonCheckboxCard
                    label="ESP Name"
                    checked={features.espName}
                    onChange={(val) => onUpdateFeature('espName', val)}
                    primaryColor={theme.primary}
                    compact
                  />
                  <NeonCheckboxCard
                    label="ESP Health"
                    checked={features.espHealth}
                    onChange={(val) => onUpdateFeature('espHealth', val)}
                    primaryColor={theme.primary}
                    compact
                  />
                  <NeonCheckboxCard
                    label="ESP Skeleton"
                    checked={features.espSkeleton}
                    onChange={(val) => onUpdateFeature('espSkeleton', val)}
                    primaryColor={theme.primary}
                    compact
                  />
                </div>

                {/* Mini Map & Streamer Mode Switches */}
                <div className="grid grid-cols-2 gap-2">
                  <div
                    className="rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: features.espMiniMap
                        ? theme.secondary
                        : 'rgba(148, 163, 184, 0.16)',
                    }}
                  >
                    <span className="text-xs font-semibold text-slate-200 truncate">
                      ESP Mini Map
                    </span>
                    <NeonToggleSwitch
                      checked={features.espMiniMap}
                      onChange={(val) => onUpdateFeature('espMiniMap', val)}
                      primaryColor={theme.primary}
                      secondaryColor={theme.secondary}
                      label="ESP Mini Map toggle"
                    />
                  </div>
                  <div
                    className="rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: features.streamerMode
                        ? theme.secondary
                        : 'rgba(148, 163, 184, 0.16)',
                    }}
                  >
                    <span className="text-xs font-semibold text-slate-200 truncate">
                      Streamer Mode
                    </span>
                    <NeonToggleSwitch
                      checked={features.streamerMode}
                      onChange={(val) => onUpdateFeature('streamerMode', val)}
                      primaryColor={theme.primary}
                      secondaryColor={theme.secondary}
                      label="Streamer Mode toggle"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'brutal' && (
              <div className="space-y-3">
                {/* Spinbot Toggle + Slider */}
                <div
                  className="rounded-xl border p-3.5 space-y-3"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: features.spinbotEnabled
                      ? `${theme.primary}75`
                      : 'rgba(148, 163, 184, 0.16)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-white">Spinbot</div>
                      <div className="text-xs text-slate-400">
                        Angular rotation speed control
                      </div>
                    </div>
                    <NeonToggleSwitch
                      checked={features.spinbotEnabled}
                      onChange={(val) => onUpdateFeature('spinbotEnabled', val)}
                      primaryColor={theme.primary}
                      secondaryColor={theme.secondary}
                      label="Spinbot toggle"
                      showOnLabel
                    />
                  </div>
                  <NeonSliderControl
                    label="Spinbot Speed"
                    value={features.spinbotSpeed}
                    min={0}
                    max={100}
                    step={1}
                    unit="%"
                    disabled={!features.spinbotEnabled}
                    primaryColor={theme.primary}
                    secondaryColor={theme.secondary}
                    onChange={(val) => onUpdateFeature('spinbotSpeed', val)}
                  />
                </div>

                {/* Fly Hack & Enemy Pull */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div
                    className="rounded-xl border px-3.5 py-3 flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: features.flyHack
                        ? `${theme.primary}75`
                        : 'rgba(148, 163, 184, 0.16)',
                    }}
                  >
                    <span className="text-sm font-semibold text-white truncate">Fly Hack</span>
                    <NeonToggleSwitch
                      checked={features.flyHack}
                      onChange={(val) => onUpdateFeature('flyHack', val)}
                      primaryColor={theme.primary}
                      secondaryColor={theme.secondary}
                      label="Fly Hack toggle"
                    />
                  </div>

                  <div
                    className="rounded-xl border px-3.5 py-3 flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: features.enemyPull
                        ? `${theme.primary}75`
                        : 'rgba(148, 163, 184, 0.16)',
                    }}
                  >
                    <span className="text-sm font-semibold text-white truncate">Enemy Pull</span>
                    <NeonToggleSwitch
                      checked={features.enemyPull}
                      onChange={(val) => onUpdateFeature('enemyPull', val)}
                      primaryColor={theme.primary}
                      secondaryColor={theme.secondary}
                      label="Enemy Pull toggle"
                    />
                  </div>
                </div>

                {/* Fast Fire Toggle + Slider */}
                <div
                  className="rounded-xl border p-3.5 space-y-3"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: features.fastFireEnabled
                      ? `${theme.primary}75`
                      : 'rgba(148, 163, 184, 0.16)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-white">Fast Fire</div>
                      <div className="text-xs text-slate-400">
                        Fire cadence multiplier
                      </div>
                    </div>
                    <NeonToggleSwitch
                      checked={features.fastFireEnabled}
                      onChange={(val) => onUpdateFeature('fastFireEnabled', val)}
                      primaryColor={theme.primary}
                      secondaryColor={theme.secondary}
                      label="Fast Fire toggle"
                      showOnLabel
                    />
                  </div>
                  <NeonSliderControl
                    label="Fire Rate Multiplier"
                    value={features.fastFireRate}
                    min={1.0}
                    max={5.0}
                    step={0.1}
                    unit="x"
                    disabled={!features.fastFireEnabled}
                    primaryColor={theme.primary}
                    secondaryColor={theme.secondary}
                    onChange={(val) => onUpdateFeature('fastFireRate', val)}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Dock matching Reference Image */}
          <div className="px-5 pb-4 pt-2 border-t border-white/[0.06] space-y-3">
            <div className="flex items-center gap-2.5">
              {/* Summary Status Box */}
              <div
                className="px-3 py-2.5 rounded-xl border min-w-[116px] shrink-0"
                style={{
                  backgroundColor: '#0E1222',
                  borderColor: 'rgba(148, 163, 184, 0.16)',
                }}
              >
                <div className="text-[11px] text-slate-400">Profile</div>
                <div
                  className="text-xs font-semibold tabular-nums"
                  style={{ color: panelStatusActive ? '#22C55E' : theme.secondary }}
                >
                  {panelStatusActive ? `Applied (${activeCount})` : `Ready (${activeCount})`}
                </div>
              </div>

              {/* Primary Gradient Action Button */}
              <button
                type="button"
                onClick={onTogglePanelActive}
                className="flex-1 py-3 px-4 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer transition-transform duration-150 active:scale-[0.98] whitespace-nowrap"
                style={{
                  background: theme.buttonGradient,
                  boxShadow: `0 6px 24px ${theme.primary}55`,
                }}
              >
                <Play className="w-4 h-4 fill-white" />
                <span>{panelStatusActive ? 'Active' : 'Apply UI'}</span>
              </button>

              {/* Settings / Theme Quick Button */}
              <button
                type="button"
                onClick={onOpenSettingsFocus}
                title="Customize panel theme"
                className="px-3.5 py-2 rounded-xl border border-white/10 bg-[#101526] hover:bg-[#161D33] text-slate-300 hover:text-white flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors shrink-0"
              >
                <Settings className="w-4 h-4" />
                <span className="text-[10px] font-medium">Theme</span>
              </button>

              {/* Reset Button */}
              <button
                type="button"
                onClick={onResetDefaults}
                title="Reset all controls"
                aria-label="Reset all controls"
                className="p-3 rounded-xl border border-white/10 bg-[#101526] hover:bg-[#161D33] text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Footer Accent Line & Tagline */}
            <div className="flex items-center gap-3 px-1">
              <div
                className="h-[2px] flex-1 rounded-full opacity-70"
                style={{
                  background: `linear-gradient(90deg, transparent, ${theme.primary})`,
                }}
              />
              <span className="text-[11px] italic text-slate-400 whitespace-nowrap">
                {styleConfig.footerTagline || 'Clean UI · Precision Controls'}
              </span>
              <div
                className="h-[2px] flex-1 rounded-full opacity-70"
                style={{
                  background: `linear-gradient(90deg, ${theme.secondary}, transparent)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
