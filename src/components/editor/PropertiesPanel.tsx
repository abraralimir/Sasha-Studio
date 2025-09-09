"use client";

import type { Tool } from "@/components/Editor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface PropertiesPanelProps {
  activeTool: Tool;
  isVideo: boolean;
  onUpscale: () => void;
  isUpscaling: boolean;
}

const renderContent = (tool: Tool, isVideo: boolean, onUpscale: () => void, isUpscaling: boolean) => {
  switch (tool) {
    case 'enhance':
      return (
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between">
                <Label htmlFor="4k-upscale" className="font-semibold">AI Upscaling</Label>
                <Switch id="4k-upscale" onCheckedChange={onUpscale} disabled={isUpscaling} />
            </div>
            <p className="text-sm text-muted-foreground mt-1">
                Increase resolution and enhance details using AI.
            </p>
          </div>
          <div>
            <Label>Sharpness</Label>
            <Slider defaultValue={[50]} max={100} step={1} className="mt-2" />
          </div>
          <div>
            <Label>Color Correction</Label>
            <Slider defaultValue={[20]} max={100} step={1} className="mt-2" />
          </div>
        </div>
      );
    case 'ratio':
        return (
            <div className="space-y-4">
                <RadioGroup defaultValue="original">
                    <Label className="font-semibold">Aspect Ratio</Label>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="original" id="r1" />
                        <Label htmlFor="r1">Original</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="instagram" id="r2" />
                        <Label htmlFor="r2">Instagram Post (1:1)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="story" id="r3" />
                        <Label htmlFor="r3">Story / Reels (9:16)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="youtube" id="r4" />
                        <Label htmlFor="r4">YouTube (16:9)</Label>
                    </div>
                </RadioGroup>
            </div>
        );
    case 'text':
      return (
        <div className="space-y-4">
          <Textarea placeholder="Your text here" />
          <Input placeholder="Font Family" defaultValue="Poppins" />
          <div>
            <Label>Font Size</Label>
            <Slider defaultValue={[24]} min={8} max={128} step={1} className="mt-2" />
          </div>
          <Button>Add Text</Button>
        </div>
      );
    case 'stickers':
        return (
            <div className="grid grid-cols-3 gap-2">
                {Array.from({length: 9}).map((_, i) => (
                    <div key={i} className="aspect-square bg-muted-foreground/20 rounded-md flex items-center justify-center text-2xl cursor-pointer hover:bg-muted-foreground/30">
                        <span>{['😀', '❤️', '🚀', '🎉', '💡', '👍', '🔥', '⭐️', '💯'][i]}</span>
                    </div>
                ))}
            </div>
        );
    case 'audio':
        if (!isVideo) return null;
        return (
            <div className="space-y-4">
                <Label>Add Audio Track</Label>
                <Input type="file" accept="audio/*" />
                <div>
                    <Label>Volume</Label>
                    <Slider defaultValue={[80]} max={100} step={1} className="mt-2" />
                </div>
            </div>
        )
    default:
      return <p className="text-sm text-muted-foreground">Select a tool to see its options.</p>;
  }
};

export function PropertiesPanel({ activeTool, isVideo, onUpscale, isUpscaling }: PropertiesPanelProps) {
  const toolInfo = {
    enhance: { title: "Enhance Media" },
    crop: { title: "Crop & Trim" },
    text: { title: "Add Text" },
    stickers: { title: "Add Stickers" },
    audio: { title: "Manage Audio" },
    slides: { title: "Edit Slides" },
    ratio: { title: "Aspect Ratio"},
  };

  return (
    <div className="w-80 bg-background border-l overflow-y-auto">
      <Card className="border-none rounded-none shadow-none h-full">
        <CardHeader>
          <CardTitle className="font-headline text-lg">{toolInfo[activeTool]?.title || 'Properties'}</CardTitle>
        </CardHeader>
        <CardContent>
          {renderContent(activeTool, isVideo, onUpscale, isUpscaling)}
        </CardContent>
      </Card>
    </div>
  );
}
