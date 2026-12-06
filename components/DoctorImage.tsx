import React, { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface DoctorImageProps {
  driveId: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export const DoctorImage: React.FC<DoctorImageProps> = ({
  driveId,
  alt,
  className = '',
  aspectClass = '',
  priority = false,
  width,
  height,
}) => {
  const size = priority ? 'w1400' : 'w1000';
  const sources = [
    `https://drive.google.com/thumbnail?id=${driveId}&sz=${size}`,
    `https://lh3.googleusercontent.com/d/${driveId}=${size}`,
    `https://drive.google.com/uc?export=view&id=${driveId}`,
  ];

  const [sourceIndex, setSourceIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (sourceIndex < sources.length - 1) {
      setSourceIndex((prev) => prev + 1);
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-slate-50 to-emerald-100/60 text-emerald-800 p-8 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-14 h-14 rounded-2xl bg-white border border-emerald-200/80 flex items-center justify-center mb-3 shadow-xs">
          <Stethoscope size={26} className="text-emerald-700" />
        </div>
        <p className="text-sm font-semibold text-slate-800 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={sources[sourceIndex]}
      alt={alt}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={handleError}
      className={`${aspectClass} ${className}`}
    />
  );
};
