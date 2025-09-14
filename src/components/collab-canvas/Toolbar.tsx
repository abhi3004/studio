'use client';

import {
  ArrowUpRight,
  Circle,
  Hand,
  Minus,
  MousePointer2,
  Palette,
  PenLine,
  Pencil,
  RectangleHorizontal,
  Redo2,
  Share2,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import AiConnector from './AiConnector';
import type { Tool } from './types';

interface ToolbarProps {
  tool: Tool;
  setTool: (tool: Tool) => void;
  color: string;
  setColor: (color: string) => void;
  strokeWidth: number;
  setStrokeWidth: (width: number) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  zoom: number;
  setZoom: (zoom: number) => void;
  boardId: string;
}

const tools: { name: Tool; icon: React.ReactNode; label: string }[] = [
  { name: 'selection', icon: <MousePointer2 />, label: 'Select' },
  { name: 'pan', icon: <Hand />, label: 'Pan' },
  { name: 'pen', icon: <Pencil />, label: 'Pen' },
  { name: 'rectangle', icon: <RectangleHorizontal />, label: 'Rectangle' },
  { name: 'circle', icon: <Circle />, label: 'Circle' },
  { name: 'line', icon: <Minus />, label: 'Line' },
  { name: 'arrow', icon: <ArrowUpRight />, label: 'Arrow' },
];

const colors = ['#000000', '#ef4444', '#f97316', '#eab308', '#22c55e', '#0ea5e9', '#6366f1', '#a855f7'];

export function Toolbar(props: ToolbarProps) {
  const { tool, setTool, color, setColor, strokeWidth, setStrokeWidth, undo, redo, canUndo, canRedo, zoom, setZoom, boardId } = props;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    // You might want to show a toast notification here.
  };

  return (
    <TooltipProvider>
      <Card className="absolute top-4 left-1/2 -translate-x-1/2 z-10 p-2 flex items-center gap-2 shadow-lg">
        {/* Tool selection */}
        <div className="flex items-center gap-1">
          {tools.map((t) => (
            <Tooltip key={t.name}>
              <TooltipTrigger asChild>
                <Button
                  variant={tool === t.name ? 'secondary' : 'ghost'}
                  size="icon"
                  onClick={() => setTool(t.name)}
                >
                  {t.icon}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{t.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        <Separator orientation="vertical" className="h-8" />
        
        {/* Color and Stroke */}
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon">
                <Palette />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-2">
              <div className="grid grid-cols-4 gap-2">
                {colors.map((c) => (
                  <Button
                    key={c}
                    variant={color === c ? 'outline' : 'ghost'}
                    size="icon"
                    className="w-8 h-8 rounded-full"
                    style={{ backgroundColor: c }}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon">
                <PenLine />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-40 p-4">
              <Slider
                min={1}
                max={20}
                step={1}
                value={[strokeWidth]}
                onValueChange={(value) => setStrokeWidth(value[0])}
              />
            </PopoverContent>
          </Popover>
        </div>
        <Separator orientation="vertical" className="h-8" />
        
        {/* Undo/Redo */}
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={undo} disabled={!canUndo}>
                <Undo2 />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Undo</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={redo} disabled={!canRedo}>
                <Redo2 />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Redo</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <Separator orientation="vertical" className="h-8" />
        
        {/* Zoom */}
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={() => setZoom(Math.max(0.1, zoom - 0.1))}>
                <ZoomOut />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Zoom Out</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
               <Button variant="ghost" className="w-16" onClick={() => setZoom(1)}>
                {Math.round(zoom * 100)}%
              </Button>
            </TooltipTrigger>
             <TooltipContent>
              <p>Reset Zoom</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={() => setZoom(Math.min(3, zoom + 0.1))}>
                <ZoomIn />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Zoom In</p>
            </TooltipContent>
          </Tooltip>
        </div>

        <Separator orientation="vertical" className="h-8" />
        
        {/* AI and Share */}
        <div className="flex items-center gap-1">
          <AiConnector />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={handleShare}>
                <Share2 />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Copy Board Link</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </Card>
    </TooltipProvider>
  );
}
