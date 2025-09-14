'use client';

import { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { Toolbar } from './Toolbar';
import type { CanvasElement, PenElement, Point, ShapeElement, Tool } from './types';

interface MainUIProps {
  boardId: string;
}

// Drawing logic helper functions
function getMouseCoordinates(event: React.MouseEvent, canvas: HTMLCanvasElement, zoom: number, panOffset: Point): Point {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const screenX = (event.clientX - rect.left) * scaleX;
  const screenY = (event.clientY - rect.top) * scaleY;

  return {
    x: (screenX / zoom) - panOffset.x,
    y: (screenY / zoom) - panOffset.y,
  };
}

function drawPen(ctx: CanvasRenderingContext2D, element: PenElement) {
  ctx.strokeStyle = element.color;
  ctx.lineWidth = element.strokeWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  if (element.points.length > 0) {
    ctx.moveTo(element.points[0].x, element.points[0].y);
    for (let i = 1; i < element.points.length; i++) {
      ctx.lineTo(element.points[i].x, element.points[i].y);
    }
  }
  ctx.stroke();
}

function drawShape(ctx: CanvasRenderingContext2D, element: ShapeElement) {
  ctx.strokeStyle = element.color;
  ctx.lineWidth = element.strokeWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  const { x1, y1, x2, y2 } = element;
  const width = x2 - x1;
  const height = y2 - y1;

  switch (element.shape) {
    case 'rectangle':
      ctx.strokeRect(x1, y1, width, height);
      break;
    case 'circle':
      const radiusX = Math.abs(width / 2);
      const radiusY = Math.abs(height / 2);
      const centerX = x1 + width / 2;
      const centerY = y1 + height / 2;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, 2 * Math.PI);
      ctx.stroke();
      break;
    case 'line':
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      break;
    case 'arrow':
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      // Draw arrowhead
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const headlen = 10 * element.strokeWidth;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headlen * Math.cos(angle - Math.PI / 6), y2 - headlen * Math.sin(angle - Math.PI / 6));
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headlen * Math.cos(angle + Math.PI / 6), y2 - headlen * Math.sin(angle + Math.PI / 6));
      ctx.stroke();
      break;
  }
}

export function MainUI({ boardId }: MainUIProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [elements, setElements] = useState<CanvasElement[]>([]);
  const [history, setHistory] = useState<CanvasElement[][]>([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const [tool, setTool] = useState<Tool>('pen');
  const [color, setColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(3);
  
  const [isDrawing, setIsDrawing] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  
  const [zoom, setZoom] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // This effect ensures that the elements array is updated when undo/redo changes historyIndex
    setElements(history[historyIndex] || []);
  }, [historyIndex, history]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High DPI scaling
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.scale(zoom, zoom);
    ctx.translate(panOffset.x, panOffset.y);

    elements.forEach((element) => {
      if (element.type === 'pen') {
        drawPen(ctx, element);
      } else if (element.type === 'shape') {
        drawShape(ctx, element);
      }
    });

    ctx.restore();
  }, [elements, zoom, panOffset]);

  const updateHistory = (newElements: CanvasElement[]) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newElements);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const handleMouseDown = (event: React.MouseEvent) => {
    if (tool === 'pan' || event.button === 1) { // Middle mouse button
      setIsPanning(true);
      return;
    }
    
    setIsDrawing(true);
    const canvas = canvasRef.current!;
    const pos = getMouseCoordinates(event, canvas, zoom, panOffset);
    const id = Date.now();
    let newElement: CanvasElement;

    if (tool === 'pen') {
      newElement = { id, type: 'pen', points: [pos], color, strokeWidth };
    } else {
      newElement = { id, type: 'shape', shape: tool as 'rectangle'|'circle'|'line'|'arrow', x1: pos.x, y1: pos.y, x2: pos.x, y2: pos.y, color, strokeWidth };
    }
    setElements(prev => [...prev, newElement]);
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (isPanning) {
      setPanOffset(prev => ({
        x: prev.x + event.movementX / zoom,
        y: prev.y + event.movementY / zoom,
      }));
      return;
    }

    if (!isDrawing) return;

    const canvas = canvasRef.current!;
    const pos = getMouseCoordinates(event, canvas, zoom, panOffset);
    
    setElements(prev => {
      const newElements = [...prev];
      const lastElement = newElements[newElements.length - 1];

      if (lastElement.type === 'pen' && tool === 'pen') {
        lastElement.points.push(pos);
      } else if (lastElement.type === 'shape') {
        lastElement.x2 = pos.x;
        lastElement.y2 = pos.y;
      }
      return newElements;
    });
  };

  const handleMouseUp = () => {
    if (isPanning) {
      setIsPanning(false);
      return;
    }
    if (isDrawing) {
      updateHistory(elements);
      setIsDrawing(false);
    }
  };

  const handleWheel = (event: React.WheelEvent) => {
    const zoomFactor = 1 - event.deltaY * 0.001;
    setZoom(prev => Math.min(Math.max(0.1, prev * zoomFactor), 5));
  };
  
  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(prev => prev - 1);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(prev => prev + 1);
    }
  };

  const cursorClass = () => {
    switch (tool) {
      case 'pen': return 'cursor-crosshair';
      case 'pan': return isPanning ? 'cursor-grabbing' : 'cursor-grab';
      default: return 'cursor-crosshair';
    }
  }

  return (
    <div className="w-full h-full relative">
      <Toolbar
        tool={tool}
        setTool={setTool}
        color={color}
        setColor={setColor}
        strokeWidth={strokeWidth}
        setStrokeWidth={setStrokeWidth}
        undo={handleUndo}
        redo={handleRedo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        zoom={zoom}
        setZoom={setZoom}
        boardId={boardId}
      />
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        className={`w-full h-full ${cursorClass()}`}
      />
    </div>
  );
}
