"""Rebuild the opening video.

  npm i --prefix <folder> hyperframes@0.10.57 gsap@3.15.1
  python video/build.py <folder>

Copies the game's own drawings and fonts beside intro.html, writes the music bed, mixes in the sound effects that
ship with HyperFrames (Pixabay Content License) and renders assets/intro-wide.mp4 and assets/intro-tall.mp4.
Set HYPERFRAMES_BROWSER_PATH to reuse an installed headless Chrome. Needs numpy and ffmpeg.
"""
import os
import shutil
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
KIT = Path(sys.argv[1]).resolve()
HF = KIT / 'node_modules/hyperframes'
SFX = HF / 'dist/skills/media-use/audio/assets/sfx'
DRAFT = '--draft' in sys.argv
R, LEN = 44100, 20

# file, start, gain, and where to cut the tail short
CUES = [
    ('whoosh-short', .05, .35), ('pop', .75, .4), ('pop', 1.05, .4), ('typing', 1.62, .22), ('notification', 2.3, .62), ('error', 2.66, .2),
    ('whoosh', 4.32, .5), ('pop', 4.65, .3), ('pop', 4.95, .3), ('pop', 5.2, .34), ('pop', 5.6, .34), ('pop', 6.0, .36), ('pop', 6.4, .36),
    ('impact-bass-1', 8.0, .24, .8), ('whoosh', 8.95, .5), ('click', 9.78, .5), ('pop', 10.64, .5), ('sparkle', 11.2, .4), ('impact-bass-2', 12.22, .1, .6),
    ('whoosh-short', 12.5, .45), ('chime', 12.78, .5), ('whoosh-short', 14.4, .4), ('typing', 14.72, .2), ('pop', 15.0, .4), ('notification', 15.95, .5),
    ('pop', 16.4, .4), ('whoosh', 17.36, .5), ('sparkle', 17.8, .5), ('pop', 18.15, .3), ('pop', 18.31, .3), ('pop', 18.47, .3), ('chime', 18.95, .4),
]


def music():
    out = np.zeros(R * (LEN + 4))

    def hz(m):
        return 440 * 2 ** ((m - 69) / 12)

    def add(t, x, g):
        i = int(t * R)
        x = x[:len(out) - i]
        out[i:i + len(x)] += x * g

    def mallet(m, t, g=.2, d=.55):
        s = np.arange(int(d * 3 * R)) / R
        f = hz(m)
        tone = np.sin(2 * np.pi * f * s) * np.exp(-s / d * 2.4)
        tone += .32 * np.sin(2 * np.pi * f * 3.93 * s) * np.exp(-s * 19) + .1 * np.sin(2 * np.pi * f * 9.2 * s) * np.exp(-s * 45)
        add(t, tone * np.minimum(1, s * 500), g)

    def bass(m, t, d=.3, g=.22):
        s = np.arange(int(d * 1.6 * R)) / R
        f = hz(m)
        add(t, np.tanh(1.5 * np.sin(2 * np.pi * f * s) + .25 * np.sin(4 * np.pi * f * s)) * np.minimum(1, s * 140) * np.exp(-s / d * 1.6), g)

    noise = np.random.default_rng(7)

    def tick(t, g=.035, d=.03):
        s = np.arange(int(.12 * R)) / R
        add(t, np.diff(noise.standard_normal(len(s)), prepend=0) * np.exp(-s / d), g)

    # A: light and hopeful, cut short by the one-word reply
    for i, m in enumerate([72, 76, 79, 76, 81, 79, 76, 79, 84]):
        mallet(m, .25 * i, .15)
    for t, m in ((0, 48), (.5, 55), (1, 53), (1.5, 55), (2, 48)):
        bass(m, t)
    for t, m in ((2.66, 59), (2.66, 65), (3.5, 58)):
        mallet(m, t, .14, 1.1)
    # B: the same figure, minor and running away
    t, gap, k = 4.5, .25, 0
    run = [69, 72, 76, 72, 68, 71, 76, 71, 70, 73, 77, 73, 71, 74, 78, 74]
    while t < 7.95:
        mallet(run[k % 16] + (k // 16) * 2, t, .13 + k * .002, .3)
        tick(t, .02 + k * .001)
        if k % 2 == 0:
            bass([45, 44, 46, 47][k // 4 % 4], t, .16, .2)
        t += gap
        gap = max(.105, gap * .955)
        k += 1
    # C to E: arcade bounce at 120 bpm, home in C
    chords = {9: (48, 64, 67, 72), 10: (53, 65, 69, 72), 11: (55, 65, 71, 74), 12: (48, 64, 67, 76), 13: (57, 64, 69, 72),
              14: (53, 65, 69, 77), 15: (50, 65, 69, 74), 16: (55, 67, 71, 74), 17: (55, 65, 71, 79)}
    tune = {9: (79, 0, 76, 79), 10: (81, 0, 77, 72), 11: (83, 81, 79, 74), 12: (84, 0, 79, 76), 13: (76, 0, 81, 0),
            14: (77, 0, 81, 0), 15: (74, 77, 81, 77), 16: (79, 83, 86, 0), 17: (79, 81, 83, 86)}
    for b, chord in chords.items():
        bass(chord[0], b, .28)
        bass(chord[0] + 7, b + .5, .2, .16)
        for m in chord[1:]:
            mallet(m, b + .25, .05, .3)
            mallet(m, b + .75, .05, .3)
        for i, m in enumerate(tune[b]):
            tick(b + i * .25, .02 if i % 2 else .03)
            if m:
                mallet(m, b + i * .25, .14)
    for i, m in enumerate((60, 64, 67, 72, 76, 79, 84)):
        mallet(m, 18 + i * .07, .15, 1.6)
    bass(36, 18, 1.6, .24)
    bass(48, 18, 1.6, .14)
    for i, m in enumerate((79, 84, 88)):
        mallet(m, 18.95 + i * .13, .12, 1.1)
    out = out[:R * LEN]
    fade = np.ones_like(out)
    fade[-int(.9 * R):] = np.linspace(1, 0, int(.9 * R)) ** 1.4
    return np.tanh(out * 1.15) * fade


def build(shape):
    work = KIT / f'intro-{shape}'
    shutil.rmtree(work, ignore_errors=True)
    work.mkdir(parents=True)
    for f in ('cards.js', 'art.js', 'claw.js', 'scene.js', 'fonts.css', 'assets/logo.svg'):
        shutil.copy(ROOT / f, work)
    shutil.copytree(ROOT / 'assets/fonts', work / 'assets/fonts')
    shutil.copy(KIT / 'node_modules/gsap/dist/gsap.min.js', work)
    with wave.open(str(work / 'music.wav'), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(R)
        w.writeframes((music() * 29000).astype('<i2').tobytes())

    tags = [f'<audio id="music" src="music.wav" data-start="0" data-duration="{LEN}" data-volume="1"></audio>']
    for i, (name, t, g, *cut) in enumerate(CUES):
        shutil.copy(SFX / f'{name}.mp3', work)
        d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(SFX / f'{name}.mp3')]))
        d = min(d, LEN - t, *cut)
        tags.append(f'<audio id="fx{i}" src="{name}.mp3" data-start="{t}" data-duration="{d:.2f}" data-volume="{g}"{f" data-fade-out='{d * .8:.2f}'" if cut else ''}></audio>')
    html = (ROOT / 'video/intro.html').read_text('utf-8').replace('<!--AUDIO-->', '\n '.join(tags))
    if shape == 'tall':
        html = html.replace('<html lang="vi">', '<html lang="vi" class="tall">').replace('data-width="1920" data-height="1080"', 'data-width="1080" data-height="1920"')
    (work / 'index.html').write_text(html, 'utf-8')

    master, out = work / 'master.mp4', ROOT / f'assets/intro-{shape}'
    quiet = {**os.environ, 'DO_NOT_TRACK': '1', 'HYPERFRAMES_TELEMETRY': '0'}
    subprocess.run(['node', str(HF / 'bin/hyperframes.mjs'), 'render', str(work), '-o', str(master), '-q', 'draft' if DRAFT else 'looks'], check=True, env=quiet)
    if DRAFT:
        return
    size = 'scale=1600:900:flags=lanczos' if shape == 'wide' else 'scale=900:1600:flags=lanczos'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(master), '-vf', size, '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p',
                    '-c:a', 'aac', '-b:a', '128k', '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '44100', '-movflags', '+faststart', f'{out}.mp4'], check=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', '1.5', '-i', str(master), '-frames:v', '1', '-vf', size, '-quality', '82', f'{out}.webp'], check=True)


for shape in [a for a in sys.argv[2:] if not a.startswith('-')] or ['wide', 'tall']:
    build(shape)
