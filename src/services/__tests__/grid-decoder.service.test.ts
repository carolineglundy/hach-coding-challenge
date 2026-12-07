import type { CoordinateEntry } from "../../models/coordinate-entry";
import { GridDecoderService } from "../grid-decoder.service";
import { CHALLENGE_DATA } from "../../data/challenge-data";

let service: GridDecoderService;

beforeEach(() => {
  service = new GridDecoderService();
});

describe("buildGrid", () => {
  it("should calculate correct grid dimensions from data", () => {
    service.buildGrid(CHALLENGE_DATA);
    expect(service.getDimensions()).toEqual({ width: 29, height: 7 });
  });

  it("should handle a single entry", () => {
    const single: CoordinateEntry[] = [{ x: 0, y: 0, symbol: "█" }];
    service.buildGrid(single);
    expect(service.getDimensions()).toEqual({ width: 1, height: 1 });
  });

  it("should skip duplicate coordinates", () => {
    const duplicates: CoordinateEntry[] = [
      { x: 0, y: 0, symbol: "A" },
      { x: 0, y: 0, symbol: "B" },
    ];
    service.buildGrid(duplicates);
    const rows = service.render();
    expect(rows[0]).toBe("A");
  });

  it("should clear previous grid state when called again", () => {
    const large: CoordinateEntry[] = [{ x: 10, y: 10, symbol: "█" }];
    const small: CoordinateEntry[] = [{ x: 1, y: 1, symbol: "▓" }];

    service.buildGrid(large);
    expect(service.getDimensions()).toEqual({ width: 11, height: 11 });

    service.buildGrid(small);
    expect(service.getDimensions()).toEqual({ width: 2, height: 2 });
  });
});

describe("render", () => {
  it("should fill empty cells with spaces", () => {
    const sparse: CoordinateEntry[] = [
      { x: 0, y: 0, symbol: "█" },
      { x: 2, y: 0, symbol: "█" },
    ];
    service.buildGrid(sparse);
    const rows = service.render();
    expect(rows[0]).toBe("█ █");
  });

  it("should produce one row per y value", () => {
    const entries: CoordinateEntry[] = [
      { x: 0, y: 0, symbol: "A" },
      { x: 0, y: 1, symbol: "B" },
      { x: 0, y: 2, symbol: "C" },
    ];
    service.buildGrid(entries);
    const rows = service.render();
    expect(rows).toHaveLength(3);
  });

  it("should render y=0 as the first row", () => {
    const entries: CoordinateEntry[] = [
      { x: 0, y: 0, symbol: "A" },
      { x: 0, y: 1, symbol: "B" },
      { x: 0, y: 2, symbol: "C" },
    ];
    service.buildGrid(entries);
    const rows = service.render();
    expect(rows[0]).toBe("A");
    expect(rows[1]).toBe("B");
    expect(rows[2]).toBe("C");
  });
});

describe("challenge data (hidden message)", () => {
  it("should render a 29x7 grid", () => {
    service.buildGrid(CHALLENGE_DATA);
    expect(service.getDimensions()).toEqual({ width: 29, height: 7 });
  });

  it("should produce 7 rows", () => {
    const rows = service.decode(CHALLENGE_DATA);
    expect(rows).toHaveLength(7);
  });

  it("should contain only valid symbols and spaces", () => {
    const rows = service.decode(CHALLENGE_DATA);
    const validChars = new Set(["█", "▓", "▒", " "]);
    for (const row of rows) {
      for (const char of row) {
        expect(validChars.has(char)).toBe(true);
      }
    }
  });
});
