import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Download, Award, FileText } from 'lucide-react';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  issuer?: string;
  fileUrl: string;
  date?: string;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  title,
  issuer,
  fileUrl,
  date,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isPdf = fileUrl.toLowerCase().endsWith('.pdf');

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-obsidian-deep/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.18 }}
          className="relative w-full max-w-4xl max-h-[92vh] bg-obsidian-raised border border-lighttext/15 rounded-[6px] shadow-2xl overflow-hidden flex flex-col z-10 text-lighttext"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-lighttext/15 bg-obsidian">
            <div className="flex items-center gap-3 min-w-0 pr-4">
              <div className="w-9 h-9 rounded-[4px] bg-saffron/15 border border-saffron/30 text-saffron flex items-center justify-center shrink-0">
                {isPdf ? <FileText size={16} /> : <Award size={16} />}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm sm:text-base font-bold text-lighttext truncate">
                  {title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-lighttext-muted">
                  {issuer && <span className="text-saffron font-medium truncate">{issuer}</span>}
                  {date && (
                    <>
                      <span>·</span>
                      <span className="font-mono text-[11px]">{date}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={fileUrl}
                download
                className="p-2 rounded-[3px] bg-obsidian-raised border border-lighttext/15 hover:border-saffron text-lighttext-muted hover:text-lighttext transition-colors"
                title="Download Document"
              >
                <Download size={15} />
              </a>
              <a
                href={fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-[3px] bg-obsidian-raised border border-lighttext/15 hover:border-saffron text-lighttext-muted hover:text-lighttext transition-colors"
                title="Open in New Tab"
              >
                <ExternalLink size={15} />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-[3px] bg-obsidian-raised border border-lighttext/15 hover:border-rose-400/50 text-lighttext-muted hover:text-rose-400 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Document View */}
          <div className="flex-1 overflow-auto p-4 sm:p-6 bg-obsidian-deep flex items-center justify-center min-h-[350px]">
            {isPdf ? (
              <div className="w-full h-[65vh] flex flex-col items-center">
                <iframe
                  src={`${fileUrl}#toolbar=0&navpanes=0`}
                  title={title}
                  className="w-full h-full rounded-[4px] border border-lighttext/15 bg-obsidian"
                />
              </div>
            ) : (
              <div className="max-w-full max-h-[70vh] flex items-center justify-center">
                <img
                  src={fileUrl}
                  alt={title}
                  className="max-w-full max-h-[70vh] object-contain rounded-[4px] border border-lighttext/15 shadow-lg"
                />
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 border-t border-lighttext/15 bg-obsidian flex items-center justify-between text-xs text-lighttext-muted">
            <span className="flex items-center gap-2 font-mono text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-saffron" />
              <span>Original Document</span>
            </span>
            <span className="hidden sm:inline font-mono text-[11px]">Press ESC to close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
