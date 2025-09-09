"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { ReactNode } from "react";

interface DownloadDialogProps {
    children: ReactNode;
}

export function DownloadDialog({ children }: DownloadDialogProps) {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
        title: "Download Started",
        description: "Your file is being prepared. This is a demo.",
    });
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Download Options</DialogTitle>
          <DialogDescription>
            Choose your preferred format and quality.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
            <div className="grid gap-3">
                <Label>Aspect Ratio</Label>
                <RadioGroup defaultValue="original" className="flex flex-wrap gap-x-4 gap-y-2">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="original" id="r_original" />
                        <Label htmlFor="r_original">Original</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="1:1" id="r_1_1" />
                        <Label htmlFor="r_1_1">Square (1:1)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="9:16" id="r_9_16" />
                        <Label htmlFor="r_9_16">Story (9:16)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="16:9" id="r_16_9" />
                        <Label htmlFor="r_16_9">Widescreen (16:9)</Label>
                    </div>
                </RadioGroup>
            </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="format" className="text-right">
              Format
            </Label>
            <Select defaultValue="mp4">
              <SelectTrigger id="format" className="col-span-3">
                <SelectValue placeholder="Select a format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mp4">MP4</SelectItem>
                <SelectItem value="mov">MOV</SelectItem>
                <SelectItem value="jpg">JPG</SelectItem>
                <SelectItem value="png">PNG</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="quality" className="text-right col-span-2">
              4K Upscaling
            </Label>
            <div className="col-span-2 flex items-center">
              <Switch id="quality" />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleDownload} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Download File</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
