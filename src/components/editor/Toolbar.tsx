"use client";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { Tool } from "@/components/Editor";
import { Scissors, Type, SmilePlus, Music, Layers, Sparkles, AspectRatio } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolButton {
  id: Tool;
  label: string;
  icon: JSX.Element;
  videoOnly?: boolean;
}

const tools: ToolButton[] = [
  { id: 'enhance', label: 'Enhance', icon: <Sparkles className="h-6 w-6" /> },
  { id: 'ratio', label: 'Aspect Ratio', icon: <AspectRatio className="h-6 w-6" /> },
  { id: 'crop', label: 'Crop & Trim', icon: <Scissors className="h-6 w-6" /> },
  { id: 'text', label: 'Text', icon: <Type className="h-6 w-6" /> },
  { id: 'stickers', label: 'Stickers', icon: <SmilePlus className="h-6 w-6" /> },
  { id: 'audio', label: 'Audio', icon: <Music className="h-6 w-6" />, videoOnly: true },
  { id: 'slides', label: 'Slides', icon: <Layers className="h-6 w-6" />, videoOnly: true },
];

interface ToolbarProps {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  isVideo: boolean;
}

export function Toolbar({ activeTool, setActiveTool, isVideo }: ToolbarProps) {
  const availableTools = tools.filter(tool => !(tool.videoOnly && !isVideo));

  return (
    <TooltipProvider>
      <div className="w-20 bg-background border-r flex flex-col items-center py-4 space-y-2">
        {availableTools.map((tool) => (
          <Tooltip key={tool.id} delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "w-14 h-14 flex flex-col items-center justify-center space-y-1 rounded-lg",
                  activeTool === tool.id && "bg-primary/10 text-primary"
                )}
                onClick={() => setActiveTool(tool.id)}
              >
                {tool.icon}
                <span className="text-xs font-medium">{tool.label}</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>{tool.label}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
