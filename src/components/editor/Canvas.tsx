"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface CanvasProps {
  file: File;
}

export function Canvas({ file }: CanvasProps) {
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setFileUrl(url);
    
    return () => {
      URL.revokeObjectURL(url);
      setFileUrl(null);
    };
  }, [file]);

  if (!fileUrl) {
    return <div className="flex-1 bg-muted flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="flex-1 bg-muted/50 flex items-center justify-center p-8 overflow-hidden">
      <div className="relative w-full h-full flex items-center justify-center">
        {file.type.startsWith('image/') ? (
          <Image
            src={fileUrl}
            alt="User uploaded content"
            fill
            style={{ objectFit: 'contain' }}
            className="shadow-2xl rounded-lg"
          />
        ) : (
          <video
            src={fileUrl}
            controls
            className="max-w-full max-h-full shadow-2xl rounded-lg"
          />
        )}
        {/* Placeholder for overlays like text and stickers */}
        <div className="absolute inset-0 pointer-events-none"></div>
      </div>
    </div>
  );
}
