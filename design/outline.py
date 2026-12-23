# /// script
# dependencies = ["fonttools", "brotli", "uharfbuzz"]
# ///
"""Turns Mona Sans into outlines, so drawings look the same on every machine.

Run: uv run design/outline.py
Writes design/type.json (wordmark and headline, for scripts/brand.ts) and
design/letters.json (an alphabet with kerning, for the share cards in src/lib/card.ts).
"""
import io, json
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

here = Path(__file__).parent
fonts = [here.parent / 'src/assets/fonts' / f'mona-sans-{name}.woff2' for name in ('latin', 'latin-ext')]


class Cut:
    """One weight and width of one font file, scaled to 1000 units per em."""

    def __init__(self, file, wght, wdth, digits):
        font = TTFont(file)
        axes = {axis.axisTag: axis.defaultValue for axis in font['fvar'].axes}
        axes.update({tag: value for tag, value in (('wght', wght), ('wdth', wdth)) if tag in axes})
        font = instantiateVariableFont(font, axes)
        font.flavor = None
        data = io.BytesIO()
        font.save(data)
        self.hb = hb.Font(hb.Face(data.getvalue()))
        self.glyphs, self.order, self.cmap = font.getGlyphSet(), font.getGlyphOrder(), font.getBestCmap()
        self.k, self.digits = 1000 / font['head'].unitsPerEm, digits
        self.cap = font['OS/2'].sCapHeight * self.k

    def shape(self, text):
        buffer = hb.Buffer()
        buffer.add_str(text)
        buffer.guess_segment_properties()
        hb.shape(self.hb, buffer, {'liga': False, 'calt': False})
        return [(self.order[i.codepoint], p.x_advance * self.k, p.x_offset * self.k)
                for i, p in zip(buffer.glyph_infos, buffer.glyph_positions)]

    def draw(self, text, track=0):
        pen = SVGPathPen(self.glyphs, ntos=lambda n: f'{n:.{self.digits}f}'.rstrip('0').rstrip('.') if self.digits else str(round(n)))
        x = 0
        for name, advance, offset in self.shape(text):
            self.glyphs[name].draw(TransformPen(pen, (self.k, 0, 0, -self.k, x + offset, 0)))
            x += advance + track
        return {'d': pen.getCommands(), 'width': round(x - track, 1)}


def line(text, wght, wdth, track):
    return Cut(fonts[0], wght, wdth, 1).draw(text, track)


def alphabet(wght, wdth):
    glyphs, kern = {}, {}
    for file in fonts:
        cut = Cut(file, wght, wdth, 0)
        for code in sorted(cut.cmap):
            char = chr(code)
            if char in glyphs or not (0x20 <= code < 0x180 or 0x2010 <= code < 0x2040 or code in (0xD7, 0x20AC, 0x2122)):
                continue
            drawn = cut.draw(char)
            glyphs[char] = [round(drawn['width']), drawn['d']]
        if file is fonts[0]:
            ascii = [chr(code) for code in range(0x21, 0x7F)]
            for a in ascii:
                for b in ascii:
                    gap = round(cut.shape(a + b)[0][1] - glyphs[a][0])
                    if gap:
                        kern[a + b] = gap
    return {'glyphs': glyphs, 'kern': kern}


(here / 'type.json').write_text(json.dumps({
    'font': 'Mona Sans (SIL OFL 1.1), outlined at 1000 units per em; wordmark at weight 740, width 108; headline at 760, 112',
    'capHeight': round(Cut(fonts[0], 740, 108, 1).cap),
    'wordmark': line('OpenMacApps', 740, 108, -22),
    'headline': [line(text, 760, 112, -36) for text in ('Mac apps', 'with nothing', 'to hide')],
}, indent=1) + '\n')
(here / 'letters.json').write_text(json.dumps({
    'font': 'Mona Sans (SIL OFL 1.1), outlined at 1000 units per em; each glyph is [advance, path]',
    'name': alphabet(760, 110),
    'text': alphabet(500, 100),
}, ensure_ascii=False, separators=(',', ':')) + '\n')
