import React, { useState } from 'react';
import {
  generateStaticIndexHtml,
  generateStaticStylesCss,
  generateStaticScriptJs,
} from '../utils/staticHtmlExporter';
import { X, Copy, Check, Download, FileCode, Layers, Code2 } from 'lucide-react';

interface StaticCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StaticCodeModal: React.FC<StaticCodeModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const htmlCode = generateStaticIndexHtml();
  const cssCode = generateStaticStylesCss();
  const jsCode = generateStaticScriptJs();

  const getCurrentCode = () => {
    switch (activeTab) {
      case 'html':
        return htmlCode;
      case 'css':
        return cssCode;
      case 'js':
        return jsCode;
    }
  };

  const getCurrentFilename = () => {
    switch (activeTab) {
      case 'html':
        return 'index.html';
      case 'css':
        return 'styles.css';
      case 'js':
        return 'script.js';
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(getCurrentCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const code = getCurrentCode();
    const filename = getCurrentFilename();
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/80 backdrop-blur-sm animate-fade-in font-inter">
      <div className="bg-[#0F172A] border border-slate-800 rounded-[16px] w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-slate-200">
        {/* Modal Header */}
        <div className="p-4 sm:px-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-[10px] bg-[#0D9488]/20 text-[#14B8A6] border border-[#0D9488]/30">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-poppins text-lg font-bold text-white flex items-center gap-2">
                Pure Static HTML, CSS & JS Code
              </h3>
              <p className="text-xs text-slate-400">
                Standalone source files for hosting on GitHub Pages, Netlify, or standard web servers.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-[10px] text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tab Controls & Toolbar */}
        <div className="px-4 sm:px-6 py-3 bg-[#0F172A] border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-[12px] border border-slate-800">
            <button
              onClick={() => setActiveTab('html')}
              className={`px-3 py-1.5 rounded-[8px] text-xs font-mono font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'html'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>index.html</span>
            </button>

            <button
              onClick={() => setActiveTab('css')}
              className={`px-3 py-1.5 rounded-[8px] text-xs font-mono font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'css'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>styles.css</span>
            </button>

            <button
              onClick={() => setActiveTab('js')}
              className={`px-3 py-1.5 rounded-[8px] text-xs font-mono font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'js'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>script.js</span>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium border border-slate-700 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#14B8A6]" />
                  <span className="text-[#14B8A6]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-300" />
                  <span>Copy File</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadFile}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-[10px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download {getCurrentFilename()}</span>
            </button>
          </div>
        </div>

        {/* Code Content Viewport */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-slate-950 font-mono text-xs sm:text-sm text-slate-300 leading-relaxed">
          <pre>
            <code>{getCurrentCode()}</code>
          </pre>
        </div>

        {/* Modal Footer */}
        <div className="p-3 px-6 bg-[#0F172A] border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Target File: <strong className="text-[#14B8A6]">{getCurrentFilename()}</strong></span>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
