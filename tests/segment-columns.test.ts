import { describe, expect, it } from 'vitest';
import { de8517845, geascript } from '../src/lib/hardware';

const area = (points: readonly (readonly [number, number])[]): number =>
  Math.abs(points.reduce((sum, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length]!;
    return sum + x * ny - nx * y;
  }, 0)) / 2;

describe('the column of DE 85 17 845 U1', () => {
  it('has 22 segments in eight bands, filling the column without overlap', () => {
    const cap = 5.8;
    const segments = de8517845.de8517845Segments(cap);
    expect(segments).toHaveLength(22);
    expect(de8517845.DE8517845_SEGMENTS).toHaveLength(22);
    const total = segments.reduce((sum, s) => sum + area(s), 0);
    expect(total).toBeCloseTo(cap * de8517845.DE8517845_BANDS.h, 2);
  });

  it('reads column strings with or without the descender', () => {
    expect(de8517845.readColumn('### ### ### ### ## ### ###')).toHaveLength(22);
    expect(de8517845.readColumn('### ### ### ### ## ### ### ##').filter(Boolean)).toHaveLength(22);
    expect(() => de8517845.readColumn('###')).toThrow();
  });
});

describe('Geascript Proportional', () => {
  it('has the 24 segments of the brochure, filling the column', () => {
    const { layout } = geascript.geascriptProportional;
    expect(layout.segments).toHaveLength(24);
    const total = layout.segments.reduce((sum, s) => sum + area(s), 0);
    expect(total).toBeCloseTo(layout.extent.width * layout.extent.height, 1);
    expect(geascript.PROPORTIONAL_CAP_HEIGHT).toBeCloseTo(7.636, 2);
  });

  it('keeps the glyphs the brochure prints, and only those', () => {
    const font = geascript.geascriptProportional;
    expect(font.glyph('A')).toHaveLength(3);
    expect(font.glyph('I')).toHaveLength(1);
    expect(font.glyph('m')).toHaveLength(5);
    expect(font.wide('P')).toHaveLength(4);
    expect(font.glyph('Q')).toBeUndefined();
    for (const char of font.documented) for (const column of font.glyph(char)!) expect(column).toHaveLength(24);
  });

  it('lays a text out one blank column apart', () => {
    const columns = geascript.proportionalColumns('AB');
    expect(columns).toHaveLength(3 + 1 + 3);
    expect(columns[3]!.some(Boolean)).toBe(false);
  });
});

describe('the Geascript cell layouts', () => {
  it('have the segments the brochure draws, and every glyph one bit per segment', () => {
    const counts = [12, 38, 95, 112];
    geascript.GEASCRIPT_CELL_FONTS.forEach((font, i) => {
      expect(font.layout.segments, font.id).toHaveLength(counts[i]!);
      for (const char of font.documented) expect(font.glyph(char), `${font.id} ${char}`).toHaveLength(counts[i]!);
    });
    expect(geascript.geascript38.glyph('A')!.filter(Boolean).length).toBeGreaterThan(10);
    expect(geascript.geascript7Plus.documented).toContain('8');
  });
});
