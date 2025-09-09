"use client";

import { useState, type FC } from 'react';
import { FileUploader } from '@/components/FileUploader';
import { Toolbar } from '@/components/editor/Toolbar';
import { Canvas } from '@/components/editor/Canvas';
import { PropertiesPanel } from '@/components/editor/PropertiesPanel';
import { DownloadDialog } from '@/components/editor/DownloadDialog';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Loader } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export type Tool = 'crop' | 'text' | 'stickers' | 'audio' | 'slides' | 'enhance' | 'ratio';
export type Media = {
  file: File;
  url: string;
};

export const Editor: FC = () => {
  const [media, setMedia] = useState<Media | null>(null);
  const [activeTool, setActiveTool] = useState<Tool>('enhance');
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleFileSelect = (file: File) => {
    setMedia({ file, url: URL.createObjectURL(file) });
  };

  if (isUploading) {
    return (
        <div className="flex flex-col items-center justify-center h-full">
            <Loader className="h-12 w-12 text-primary animate-spin" />
            <p className="text-muted-foreground mt-4">Processing your file...</p>
        </div>
    );
  }


  if (!media) {
    return <FileUploader onFileSelect={handleFileSelect} />;
  }
  
  const isVideo = media.file.type.startsWith('video/');

  return (
    <div className="flex h-full">
      <Toolbar activeTool={activeTool} setActiveTool={setActiveTool} isVideo={isVideo} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-shrink-0 bg-background border-b p-2 flex items-center justify-between">
           <Button variant="ghost" size="sm" onClick={() => setMedia(null)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <p className="text-sm font-medium text-muted-foreground truncate max-w-xs">{media.file.name}</p>
          <DownloadDialog>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Download className="h-4 w-4 mr-2" />
                Download
            </Button>
          </DownloadDialog>
        </div>
        <div className="flex-1 flex overflow-hidden">
            <Canvas media={media} />
            <PropertiesPanel activeTool={activeTool} isVideo={isVideo} />
        </div>
      </div>
    </div>
  );
};
