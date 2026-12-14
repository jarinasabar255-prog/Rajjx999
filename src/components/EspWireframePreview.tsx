import React from 'react';
import { PanelFeaturesState, ThemePreset } from '../types/panel';

interface EspWireframePreviewProps {
  features: PanelFeaturesState;
  theme: ThemePreset;
}

export const EspWireframePreview: React.FC<EspWireframePreviewProps> = ({ features, theme }) => {
  const activeVisualCount = [
    features.espLine,
    features.espBox,
    features.espFillBox,
    features.espName,
    features.espHealth,
    features.espSkeleton,
    features.espMiniMap,
    features.streamerMode,
  ].filter(Boolean).length;

  return (
    <div
      className="relative w-full h-44 rounded-xl overflow-hidden border transition-all duration-200 select-none"
      style={{
        backgroundColor: '#060811',
        borderColor: theme.borderSubtle,
      }}
    >
      {/* Subtle coordinate grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Streamer mode privacy overlay indicator */}
      {features.streamerMode && (
        <div className="absolute inset-0 backdrop-blur-[2px] bg-slate-950/35 z-20 flex items-end justify-start p-2.5 pointer-events-none">
          <span
            className="text-[11px] font-medium px-2 py-0.5 rounded border"
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              borderColor: theme.secondary,
              color: theme.secondary,
            }}
          >
            Streamer Safe Capture Masked
          </span>
        </div>
      )}

      {/* Mini Map Radar (Top Right) */}
      {features.espMiniMap && (
        <div
          className="absolute top-2.5 right-2.5 w-14 h-14 rounded-lg border flex items-center justify-center z-10"
          style={{
            backgroundColor: 'rgba(9, 12, 24, 0.9)',
            borderColor: theme.secondary,
            boxShadow: `0 0 12px ${theme.accentGlow}`,
          }}
        >
          <div className="w-10 h-10 rounded-full border border-slate-700/80 relative flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-white" />
            <div
              className="w-1.5 h-1.5 rounded-full absolute top-1.5 right-2"
              style={{ backgroundColor: theme.primary }}
            />
            <div
              className="w-1.5 h-1.5 rounded-full absolute bottom-2 left-2"
              style={{ backgroundColor: theme.secondary }}
            />
          </div>
        </div>
      )}

      {/* Top Left Preview Label */}
      <div className="absolute top-2.5 left-3 z-10 flex items-center gap-2 text-[11px] text-slate-400">
        <span className="font-medium text-slate-300">ESP Overlay Preview</span>
        <span aria-hidden="true">·</span>
        <span className="font-mono tabular-nums">{activeVisualCount}/8 active</span>
      </div>

      {/* SVG Target Wireframe */}
      <svg
        viewBox="0 0 320 176"
        className="w-full h-full relative z-10"
        aria-label="ESP visual control preview"
      >
        {/* ESP Line from top center to target */}
        {features.espLine && (
          <line
            x1="160"
            y1="8"
            x2="160"
            y2="46"
            stroke={theme.secondary}
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
        )}

        {/* ESP Fill Box */}
        {features.espFillBox && (
          <rect
            x="130"
            y="46"
            width="60"
            height="104"
            rx="3"
            fill={theme.primary}
            fillOpacity="0.16"
          />
        )}

        {/* ESP Box */}
        {features.espBox && (
          <rect
            x="130"
            y="46"
            width="60"
            height="104"
            rx="3"
            fill="none"
            stroke={theme.primary}
            strokeWidth="1.75"
          />
        )}

        {/* ESP Health Bar (left side of box) */}
        {features.espHealth && (
          <g>
            <rect x="122" y="46" width="4" height="104" rx="1.5" fill="#1E293B" />
            <rect x="122" y="64" width="4" height="86" rx="1.5" fill="#22C55E" />
          </g>
        )}

        {/* ESP Name Label */}
        {features.espName && (
          <text
            x="160"
            y="39"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            Target_01 [42m]
          </text>
        )}

        {/* ESP Skeleton */}
        <g
          stroke={features.espSkeleton ? theme.secondary : 'rgba(148, 163, 184, 0.25)'}
          strokeWidth={features.espSkeleton ? '2' : '1.25'}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Head */}
          <circle cx="160" cy="60" r="8" />
          {/* Spine */}
          <line x1="160" y1="68" x2="160" y2="105" />
          {/* Shoulders & Arms */}
          <polyline points="142,88 148,74 160,74 172,74 178,88" />
          <line x1="142" y1="88" x2="139" y2="104" />
          <line x1="178" y1="88" x2="181" y2="104" />
          {/* Pelvis & Legs */}
          <polyline points="148,142 151,123 160,105 169,123 172,142" />
        </g>
      </svg>
    </div>
  );
};
