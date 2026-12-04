"""Offline inspection: python scripts/font-lab.py OUTPUT_DIR FACE.ttf [FACE.ttf ...].
Requires fontTools and the HarfBuzz hb-shape/hb-view utilities on PATH. Does not
install, activate or redistribute fonts. Reference is a single Arabic run, not a UBA engine.
"""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
from fontTools.ttLib import TTFont

SAMPLE = 'السَّلَامُ عَلَيْكُمْ لا لأ لإ لآ گ چ پ ژ'
PROBES = {'marked': 'سَّ', 'lam-alef': 'لا', 'joined': 'ببب', 'nonjoining': 'دب', 'Iraqi': 'گچپژ'}


def features(font, table):
    if table not in font:
        return []
    layout = font[table].table
    scripts = [s.Script for s in layout.ScriptList.ScriptRecord if s.ScriptTag == 'arab']
    indexes = set()
    for script in scripts:
        for lang in [script.DefaultLangSys, *(r.LangSys for r in script.LangSysRecord)]:
            if lang:
                indexes.update(lang.FeatureIndex)
                if lang.ReqFeatureIndex != 0xffff:
                    indexes.add(lang.ReqFeatureIndex)
    return sorted({layout.FeatureList.FeatureRecord[i].FeatureTag for i in indexes})


def inspect(path, out):
    with TTFont(path) as font:
        cmap = font.getBestCmap()
        data = {'face': font['name'].getDebugName(4), 'version': font['name'].getDebugName(5),
                'file_sha256': hashlib.sha256(path.read_bytes()).hexdigest(), 'upem': font['head'].unitsPerEm,
                'arab_script_GSUB': features(font, 'GSUB'), 'arab_script_GPOS': features(font, 'GPOS'),
                'advance_or_null': {f'U+{ord(c):04X}': font['hmtx'][cmap[ord(c)]][0] if ord(c) in cmap else None
                                    for c in sorted(set(SAMPLE + 'iW\ufedf\ufeb3\ufe8e\ufefb\ufb92'))}}
    # Pass hex to avoid Windows console code-page conversion. Numeric glyph IDs
    # are only meaningful within this exact font; zero is the missing glyph.
    def args(text):
        return [str(path), '--shapers=ot', '--direction=rtl', '--script=arab', '--language=ar',
                '-u', ','.join(f'{ord(c):04x}' for c in text)]
    data['runs'] = {name: json.loads(subprocess.check_output(['hb-shape', '--no-glyph-names', '-O', 'json', *args(text)]))
                    for name, text in PROBES.items()}
    subprocess.run(['hb-view', '--font-size=24', '--margin=8', '--output-format=png',
                    f'--output-file={out / (path.stem + "-reference.png")}', *args(SAMPLE)], check=True)
    return data


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    output = Path(sys.argv[1]); output.mkdir(parents=True, exist_ok=True)
    report = {'harfbuzz': subprocess.check_output(['hb-shape', '--version'], text=True).splitlines()[0],
              'reference_text': SAMPLE, 'probe_text': PROBES, 'faces': [inspect(Path(p), output) for p in sys.argv[2:]]}
    (output / 'faces.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
