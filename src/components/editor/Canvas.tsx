"use client";

import Image from 'next/image';
import type { Media } from '@/components/Editor';

interface CanvasProps {
  media: Media;
}

export function Canvas({ media }: CanvasProps) {

  return (
    <div className="flex-1 bg-muted/50 flex items-center justify-center p-8 overflow-hidden">
      <div className="relative w-full h-full flex items-center justify-center">
        {media.file.type.startsWith('image/') ? (
          <Image
            src={media.url}
            alt="User uploaded content"
            fill
            style={{ objectFit: 'contain' }}
            className="shadow-2xl rounded-lg"
          />
        ) : (
          <video
            src={media.url}
            controls
            className="max-w-full max-h-full shadow-2xl rounded-lg"
          />
        )}
        <div className="absolute inset-0 pointer-events-none"></div>
      </div>
    </div>
  );
}
