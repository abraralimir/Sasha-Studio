"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import type { Media } from '@/components/Editor';
import { Loader } from 'lucide-react';

interface CanvasProps {
  media: Media;
  isProcessing: boolean;
}

export function Canvas({ media, isProcessing }: CanvasProps) {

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
        {isProcessing && (
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center rounded-lg">
                <Loader className="h-12 w-12 text-white animate-spin" />
                <p className="text-white mt-4 font-semibold">Upscaling image...</p>
            </div>
        )}
        <div className="absolute inset-0 pointer-events-none"></div>
      </div>
    </div>
  );
}
