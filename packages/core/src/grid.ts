/** How a picture is cut into cells of the same size. All numbers are pixels of the picture. */
export interface Grid {
  /** How many cells are next to each other and below each other. Default 1. */
  columns?: number;
  rows?: number;
  /** Pixels around all cells, and between them. Default 0. */
  margin?: number;
  gap?: number;
}

export interface Size { width: number; height: number }
export interface Box extends Size { x: number; y: number }

/** The size of one cell. It isn't a whole number when the picture can't be divided evenly. */
export function cellSize(picture: Size, { columns = 1, rows = 1, margin = 0, gap = 0 }: Grid): Size {
  return {
    width: (picture.width - margin * 2 - gap * (columns - 1)) / columns,
    height: (picture.height - margin * 2 - gap * (rows - 1)) / rows,
  };
}

/** Where a cell is in the picture. Cells are counted from 0, row by row. */
export function cellBox(picture: Size, grid: Grid, cell: number): Box {
  const { columns = 1, margin = 0, gap = 0 } = grid;
  const { width, height } = cellSize(picture, grid);
  return { x: margin + (cell % columns) * (width + gap), y: margin + Math.floor(cell / columns) * (height + gap), width, height };
}
