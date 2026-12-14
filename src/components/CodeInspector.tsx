import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, Code2 } from 'lucide-react';
import {
  CSharpFramework,
  PanelFeaturesState,
  PanelStyleConfig,
} from '../types/panel';
import {
  CSharpFileArtifact,
  generateWinFormsFiles,
  generateWpfFiles,
} from '../utils/csharpGenerator';

interface CodeInspectorProps {
  framework: CSharpFramework;
  setFramework: (fw: CSharpFramework) => void;
  styleConfig: PanelStyleConfig;
  features: PanelFeaturesState;
}

export const CodeInspector: React.FC<CodeInspectorProps> = ({
  framework,
  setFramework,
  styleConfig,
  features,
}) => {
  const files: CSharpFileArtifact[] = useMemo(() => {
    return framework === 'winforms'
      ? generateWinFormsFiles(styleConfig, features)
      : generateWpfFiles(styleConfig, features);
  }, [framework, styleConfig, features]);

  const [selectedFileId, setSelectedFileId] = useState<string>(files[0].id);
  const [copied, setCopied] = useState(false);

  const activeFile = files.find((f) => f.id === selectedFileId) || files[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleDownload = () => {
    const blob = new Blob([activeFile.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0C101B] overflow-hidden flex flex-col">
      {/* Code Inspector Header */}
      <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Code2 className="w-4 h-4 text-violet-400" />
          <h2 className="font-display text-sm font-semibold text-white">
            C# Source Export
          </h2>
          <span className="text-xs text-slate-400">
            · Synced with live theme
          </span>
        </div>

        {/* WinForms vs WPF Segmented Switch */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#080B14] border border-slate-800">
          <button
            type="button"
            onClick={() => setFramework('winforms')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              framework === 'winforms'
                ? 'bg-violet-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            WinForms (GDI+)
          </button>
          <button
            type="button"
            onClick={() => setFramework('wpf')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              framework === 'wpf'
                ? 'bg-violet-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            WPF (XAML)
          </button>
        </div>
      </div>

      {/* File Tabs + Actions */}
      <div className="px-4 py-2.5 border-b border-slate-800/80 bg-[#090C16] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {files.map((file) => {
            const active = file.id === activeFile.id;
            return (
              <button
                key={file.id}
                type="button"
                onClick={() => setSelectedFileId(file.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {file.filename}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-violet-600 hover:bg-violet-500 text-white flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* File Description Line */}
      <div className="px-4 py-2 border-b border-slate-800/60 text-xs text-slate-400 bg-[#0A0D18]">
        {activeFile.summary}
      </div>

      {/* Scrollable Code Block */}
      <div className="max-h-[420px] overflow-auto p-4 bg-[#070911]">
        <pre className="font-mono text-xs leading-relaxed text-slate-200 whitespace-pre">
          <code>{activeFile.code}</code>
        </pre>
      </div>
    </div>
  );
};
