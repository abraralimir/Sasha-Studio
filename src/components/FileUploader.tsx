"use client";

import { useState, useCallback, type DragEvent, type ChangeEvent } from 'react';
import { UploadCloud } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
}

export function FileUploader({ onFileSelect }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();

  const handleFile = useCallback((file: File | undefined | null) => {
    if (file) {
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        onFileSelect(file);
      } else {
        toast({
          title: 'Invalid File Type',
          description: 'Please upload an image or video file.',
          variant: 'destructive',
        });
      }
    }
  }, [onFileSelect, toast]);

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };
  
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);
  };

  return (
    <div className="flex items-center justify-center h-full p-4">
      <div
        className={`w-full max-w-2xl p-10 border-2 border-dashed rounded-2xl text-center transition-colors duration-300 ${isDragging ? 'border-primary bg-primary/10' : 'border-border'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <UploadCloud className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="font-headline text-2xl font-bold mb-2">Drag & Drop Your File</h2>
        <p className="text-muted-foreground mb-6">or click to browse</p>
        <label htmlFor="file-upload" className="cursor-pointer bg-primary text-primary-foreground font-semibold py-2 px-6 rounded-lg inline-block hover:bg-primary/90 transition-colors">
          Upload Image or Video
        </label>
        <input id="file-upload" type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
        <p className="text-xs text-muted-foreground mt-4">Supports most image and video formats.</p>
      </div>
    </div>
  );
}
