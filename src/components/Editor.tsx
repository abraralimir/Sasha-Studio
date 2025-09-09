"use client";

import { useState, type FC } from 'react';
import { FileUploader } from '@/components/FileUploader';
import { Toolbar } from '@/components/editor/Toolbar';
import { Canvas } from '@/components/editor/Canvas';
import { PropertiesPanel } from '@/components/editor/PropertiesPanel';
import { DownloadDialog } from '@/components/editor/DownloadDialog';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download } from 'lucide-react';
import { upscaleImage } from '@/ai/flows/upscale';
import { upscaleVideo } from '@/ai/flows/upscale-video';
import { useToast } from '@/hooks/use-toast';

export type Tool = 'crop' | 'text' | 'stickers' | 'audio' | 'slides' | 'enhance' | 'ratio';
export type Media = {
  file: File;
  url: string;
};

export const Editor: FC = () => {
  const [media, setMedia] = useState<Media | null>(null);
  const [activeTool, setActiveTool] = useState<Tool>('enhance');
  const [isUpscaling, setIsUpscaling] = useState(false);
  const { toast } = useToast();

  const handleFileSelect = (file: File) => {
    setMedia({ file, url: URL.createObjectURL(file) });
  };
  
  const handleUpscale = async () => {
    if (!media) return;

    setIsUpscaling(true);
    try {
        const reader = new FileReader();
        reader.readAsDataURL(media.file);
        reader.onloadend = async () => {
            const base64data = reader.result as string;
            let result;
            if (media.file.type.startsWith('image/')) {
                result = await upscaleImage({ photoDataUri: base64data });
                setMedia(prev => prev ? { ...prev, url: result.upscaledPhotoDataUri } : null);
            } else if (media.file.type.startsWith('video/')) {
                // Video upscaling is a placeholder for now.
                toast({ title: "Video upscaling is not yet supported in this demo.", variant: "default"});
                // result = await upscaleVideo({ videoDataUri: base64data });
                // setMedia(prev => prev ? { ...prev, url: result.upscaledVideoDataUri } : null);
            }
        };
    } catch (error: any) {
        console.error("Upscaling failed", error);
        if (error.message && error.message.includes('429 Too Many Requests')) {
            toast({
                title: "Rate Limit Exceeded",
                description: "You've made too many requests. Please wait a bit and try again.",
                variant: "destructive",
            });
        } else {
            toast({
                title: "Upscaling Failed",
                description: "Something went wrong while upscaling your media.",
                variant: "destructive",
            });
        }
    } finally {
        setIsUpscaling(false);
    }
  };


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
            <Canvas media={media} isProcessing={isUpscaling} />
            <PropertiesPanel activeTool={activeTool} isVideo={isVideo} onUpscale={handleUpscale} isUpscaling={isUpscaling}/>
        </div>
      </div>
    </div>
  );
};
