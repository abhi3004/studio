export type Point = { x: number; y: number };
export type Tool = 'selection' | 'pen' | 'rectangle' | 'circle' | 'line' | 'arrow' | 'pan';

export type Element = {
  id: number;
};

export interface PenElement extends Element {
  type: 'pen';
  points: Point[];
  color: string;
  strokeWidth: number;
}

export interface ShapeElement extends Element {
  type: 'shape';
  shape: 'rectangle' | 'circle' | 'line' | 'arrow';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  strokeWidth: number;
}

export type CanvasElement = PenElement | ShapeElement;
