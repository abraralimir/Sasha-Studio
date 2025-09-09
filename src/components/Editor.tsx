"use client";

import { useState, type FC } from 'react';
import { FileUploader } from '@/components/FileUploader';
import { Toolbar } from '@/components/editor/Toolbar';
import { Canvas } from '@/components/editor/Canvas';
import { PropertiesPanel } from '@/components/editor/PropertiesPanel';
import { DownloadDialog } from '@/components/editor/DownloadDialog';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download } from 'lucide-react';

export type Tool = 'crop' | 'text' | 'stickers' | 'audio' | 'slides' | 'enhance' | 'ratio';

export const Editor: FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [activeTool, setActiveTool] = useState<Tool>('enhance');

  if (!file) {
    return <FileUploader onFileSelect={setFile} />;
  }
  
  const isVideo = file.type.startsWith('video/');

  return (
    <div className="flex h-full">
      <Toolbar activeTool={activeTool} setActiveTool={setActiveTool} isVideo={isVideo} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-shrink-0 bg-background border-b p-2 flex items-center justify-between">
           <Button variant="ghost" size="sm" onClick={() => setFile(null)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <p className="text-sm font-medium text-muted-foreground truncate max-w-xs">{file.name}</p>
          <DownloadDialog>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Download className="h-4 w-4 mr-2" />
                Download
            </Button>
          </DownloadDialog>
        </div>
        <div className="flex-1 flex overflow-hidden">
            <Canvas file={file} />
            <PropertiesPanel activeTool={activeTool} isVideo={isVideo} />
        </div>
      </div>
    </div>
  );
};
