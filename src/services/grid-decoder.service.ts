import type { CoordinateEntry } from "../models/coordinate-entry";

export class GridDecoderService {
  private symbolMap: Map<string, string> = new Map();
  private maxColumnIndex = 0;
  private maxRowIndex = 0;

  private toCoordinateKey(x: number, y: number): string {
    return `${x},${y}`;
  }

  public buildGrid(coordinateEntries: CoordinateEntry[]): void {
    this.symbolMap.clear();
    this.maxColumnIndex = 0;
    this.maxRowIndex = 0;

    for (const { x, y, symbol } of coordinateEntries) {
      if (!this.symbolMap.has(this.toCoordinateKey(x, y))) {
        this.symbolMap.set(this.toCoordinateKey(x, y), symbol);
      }
      if (x > this.maxColumnIndex) this.maxColumnIndex = x;
      if (y > this.maxRowIndex) this.maxRowIndex = y;
    }
  }

  public render(): string[] {
    const renderedRows: string[] = [];
    for (let y = 0; y <= this.maxRowIndex; y++) {
      let currentRow = "";
      for (let x = 0; x <= this.maxColumnIndex; x++) {
        currentRow += this.symbolMap.get(this.toCoordinateKey(x, y)) ?? " ";
      }
      renderedRows.push(currentRow);
    }
    return renderedRows;
  }

  public decode(coordinateEntries: CoordinateEntry[]): string[] {
    this.buildGrid(coordinateEntries);
    return this.render();
  }

  public getDimensions(): { width: number; height: number } {
    return { width: this.maxColumnIndex + 1, height: this.maxRowIndex + 1 };
  }
}
