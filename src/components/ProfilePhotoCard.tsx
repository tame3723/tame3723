import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, MapPin, Code2 } from 'lucide-react';

interface ProfilePhotoCardProps {
  className?: string;
  imageSrc?: string;
}

export const ProfilePhotoCard: React.FC<ProfilePhotoCardProps> = ({
  className = '',
  imageSrc = './assets/images/tanishk_avatar_real.webp',
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={`relative group ${className}`}
    >
      {/* Outer Glow Halo */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan/20 via-cyan/5 to-cyan/20 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Main Container */}
      <div className="relative w-full max-w-[340px] sm:max-w-[380px] mx-auto aspect-[4/5] bg-surface/90 border border-line rounded-2xl p-4 backdrop-blur-md overflow-hidden flex flex-col justify-between group-hover:border-cyan/40 transition-colors duration-300 shadow-2xl">
        {/* HUD Corner Accents */}
        <div className="absolute top-2 left-2 text-[9px] font-mono text-cyan/50 select-none">┌ sys.id</div>
        <div className="absolute top-2 right-2 text-[9px] font-mono text-cyan/50 select-none">┐ 2024-2028</div>
        <div className="absolute bottom-2 left-2 text-[9px] font-mono text-cyan/50 select-none">└ 30.3165° N</div>
        <div className="absolute bottom-2 right-2 text-[9px] font-mono text-cyan/50 select-none">┘ 78.0322° E</div>

        {/* Top Status Bar */}
        <div className="flex items-center justify-between z-10 px-1 pt-1 font-mono text-[10px]">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan/10 border border-cyan/30 text-cyan">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
            <span className="font-semibold tracking-wider">AVAILABLE FOR ROLES</span>
          </div>
          <span className="text-content-faint">ID: TS-590016061</span>
        </div>

        {/* Image Display Area with Intelligent Fallback */}
        <div className="relative flex-1 my-3 rounded-xl overflow-hidden border border-line/80 bg-surface-deep flex items-center justify-center group-hover:border-line-hover transition-colors">
          {/* Subtle Grid Lines Background */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #06B6D4 1px, transparent 0)',
              backgroundSize: '18px 18px',
            }}
          />

          {/* Actual Photo (if present in public/assets/profile.jpg) */}
          {!imageError && (
            <img
              src={imageSrc}
              alt="Tanishk Sharma"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ${
                imageLoaded ? 'opacity-100 scale-100 group-hover:scale-105' : 'opacity-0 scale-95'
              }`}
            />
          )}

          {/* Fallback Graphic (when image not yet placed) */}
          {(!imageLoaded || imageError) && (
            <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center space-y-4">
              {/* Monogram Seal */}
              <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-surface-elevated to-surface border border-cyan/30 flex items-center justify-center shadow-lg group-hover:border-cyan transition-colors">
                <div className="absolute inset-1 rounded-xl border border-line/60 flex items-center justify-center">
                  <span className="font-display font-black text-3xl text-content-primary tracking-tight">
                    TS<span className="text-cyan">.</span>
                  </span>
                </div>
                {/* Rotating decorative halo */}
                <div className="absolute -inset-2 rounded-2xl border border-cyan/15 animate-spin" style={{ animationDuration: '24s' }} />
              </div>

              {/* Developer Metadata */}
              <div className="space-y-1 font-mono">
                <div className="text-xs font-bold text-content-primary font-sans">
                  Tanishk Sharma
                </div>
                <div className="text-[11px] text-cyan font-medium">
                  Data Science · Systems · ML
                </div>
                <div className="text-[10px] text-content-muted flex items-center justify-center gap-1 pt-1">
                  <MapPin size={10} />
                  <span>UPES Dehradun</span>
                </div>
              </div>

              {/* Subtle Helper Note */}
              <div className="px-2.5 py-1 rounded bg-surface/80 border border-line text-[9px] font-mono text-content-faint">
                Photo slot: public/assets/profile.jpg
              </div>
            </div>
          )}

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-deep/90 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Bottom Details Footer */}
        <div className="z-10 px-1 pb-1 font-mono text-[11px] space-y-1.5">
          <div className="flex items-center justify-between text-content-muted">
            <span className="flex items-center gap-1 text-content-secondary">
              <Code2 size={12} className="text-cyan" />
              <span>Full-Stack & ML</span>
            </span>
            <span className="flex items-center gap-1 text-content-secondary">
              <ShieldCheck size={12} className="text-cyan" />
              <span>UPCL Certified</span>
            </span>
          </div>

          <div className="pt-2 border-t border-line flex items-center justify-between text-[10px] text-content-faint">
            <span>CGPA: 8.72 / 10.0</span>
            <span className="text-cyan flex items-center gap-1">
              <Sparkles size={10} />
              <span>AEROSPACE MINOR</span>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
