/** Link between a column of one table and a column of another table. */
export interface Connection {
  id: string;
  fromTable: string;
  fromColumn: string;
  toTable: string;
  toColumn: string;
}

/** Position on the canvas. */
export interface ObjectPosition {
  x: number;
  y: number;
}

/** Table that the user placed on the canvas. */
export interface TableInstance {
  id: string;
  tableId: string;
  name: string;
  position: ObjectPosition;
  primaryKey: string | null;
  isTarget: boolean;
  columns: Array<{ name: string; type: string; sample: string }>;
}

/** Zoom and position of the canvas. */
export type CanvasTransform = {
  scale: number;
} & ObjectPosition;

/** Table that the user can add to the canvas, with its columns. */
export type TableCardColumnList = {
  id: string;
  name: string;
  columns: {
    name: string;
    type: string;
    sample: string;
  }[];
  rows: number;
};
