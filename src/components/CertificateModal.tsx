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
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-surface-deep/80 backdrop-blur-md"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl max-h-[92vh] bg-surface-elevated/95 border border-line rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10 font-mono"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-line bg-surface/80">
            <div className="flex items-center gap-3 min-w-0 pr-4">
              <div className="w-8 h-8 rounded-lg bg-cyan/10 border border-cyan/30 flex items-center justify-center text-cyan shrink-0">
                {isPdf ? <FileText size={16} /> : <Award size={16} />}
              </div>
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-content-primary font-sans truncate">
                  {title}
                </h3>
                <div className="flex items-center gap-2 text-[11px] text-content-muted">
                  {issuer && <span className="text-cyan truncate">{issuer}</span>}
                  {date && (
                    <>
                      <span>·</span>
                      <span>{date}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={fileUrl}
                download
                className="p-2 rounded-lg bg-surface border border-line hover:border-line-hover text-content-secondary hover:text-content-primary transition-colors"
                title="Download Document"
              >
                <Download size={15} />
              </a>
              <a
                href={fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-surface border border-line hover:border-line-hover text-content-secondary hover:text-content-primary transition-colors"
                title="Open Fullscreen in New Tab"
              >
                <ExternalLink size={15} />
              </a>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-surface border border-line hover:border-red-500/50 text-content-secondary hover:text-red-400 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Document Content View */}
          <div className="flex-1 overflow-auto p-4 sm:p-6 bg-surface-deep/60 flex items-center justify-center min-h-[350px]">
            {isPdf ? (
              <div className="w-full h-[65vh] flex flex-col items-center">
                <iframe
                  src={`${fileUrl}#toolbar=0&navpanes=0`}
                  title={title}
                  className="w-full h-full rounded-lg border border-line bg-surface"
                />
              </div>
            ) : (
              <div className="max-w-full max-h-[70vh] flex items-center justify-center">
                <img
                  src={fileUrl}
                  alt={title}
                  className="max-w-full max-h-[70vh] object-contain rounded-lg border border-line shadow-lg"
                />
              </div>
            )}
          </div>

          {/* Footer info */}
          <div className="px-5 py-3 border-t border-line bg-surface/60 flex items-center justify-between text-[11px] text-content-muted">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              <span>OFFICIAL VERIFIED CREDENTIAL</span>
            </span>
            <span className="hidden sm:inline">Press ESC to dismiss</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
