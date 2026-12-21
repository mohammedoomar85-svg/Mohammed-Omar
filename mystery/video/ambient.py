# Quiet, mysterious music bed for the how-to-play video (no sound effects).
# A slow D-minor drone with soft, sparse bell notes and a long reverb. Deterministic (fixed seed).
# Usage: python3 ambient.py <seconds> <out.wav> [noair]   (noair: leave out the wind/air noise layer)
import sys, wave
import numpy as np
from scipy import signal

SR = 48000
dur = float(sys.argv[1]); out = sys.argv[2]
n = int(dur * SR); t = np.arange(n) / SR
rng = np.random.default_rng(7)
hz = lambda midi: 440 * 2 ** ((midi - 69) / 12)

def lp(x, f): return signal.sosfilt(signal.butter(2, f, 'low', fs=SR, output='sos'), x)

# 1) Drone: chord changes every 16 s (Dm → Bb → Gm → A), detuned saws, low-passed, slow swell.
chords = [[38, 45, 50, 53], [34, 41, 46, 50], [31, 38, 43, 46], [33, 40, 45, 49]]
seg = 16.0
drone = np.zeros(n)
for ci in range(int(np.ceil(dur / seg)) + 1):
    notes = chords[ci % 4]; a = int(max(0, (ci * seg - 2) * SR)); b = int(min(n, ((ci + 1) * seg + 2) * SR))
    if a >= n: break
    tt = t[a:b]; part = np.zeros(b - a)
    for m in notes:
        for det in (-0.08, 0.08):
            ph = 2 * np.pi * hz(m + det) * tt
            part += 0.5 * signal.sawtooth(ph) + 0.5 * np.sin(ph)
    # crossfade window over 2 s each side
    L = b - a; w = np.ones(L); f = int(2 * SR)
    w[:f] = np.linspace(0, 1, f) ** 1.5; w[-f:] = np.linspace(1, 0, f) ** 1.5
    drone[a:b] += part * w
drone = lp(drone, 520)
drone *= 0.75 + 0.25 * np.sin(2 * np.pi * 0.07 * t)          # slow breathing

# 2) Sparse bell notes from D minor pentatonic, soft attack, long decay.
bells = np.zeros(n); scale = [62, 65, 67, 69, 72, 74, 77]
tb = 3.0
while tb < dur - 3:
    m = scale[rng.integers(len(scale))]; L = int(4.5 * SR); a = int(tb * SR); b = min(n, a + L)
    tt = np.arange(b - a) / SR
    env = (1 - np.exp(-tt / 0.02)) * np.exp(-tt / 1.4)
    tone = np.sin(2 * np.pi * hz(m) * tt) + 0.25 * np.sin(2 * np.pi * hz(m) * 2.76 * tt) * np.exp(-tt / 0.4)
    bells[a:b] += tone * env * rng.uniform(0.5, 0.9)
    tb += rng.uniform(2.6, 4.6)

# 3) Low air/noise texture.
air = lp(signal.sosfilt(signal.butter(2, [200, 1500], 'band', fs=SR, output='sos'), rng.standard_normal(n)), 1200)
air *= 0.5 + 0.5 * np.sin(2 * np.pi * 0.03 * t + 1)

mix = drone / np.max(np.abs(drone)) * 0.55 + bells / np.max(np.abs(bells)) * 0.28 + air / np.max(np.abs(air)) * (0 if 'noair' in sys.argv[3:] else 0.06)

# Simple stereo reverb: two decaying noise impulse responses.
def ir(seed):
    r = np.random.default_rng(seed); L = int(3.2 * SR); x = r.standard_normal(L) * np.exp(-np.arange(L) / SR / 0.9)
    return lp(x, 4000) / np.sqrt(np.sum(x ** 2))
wetL = signal.fftconvolve(mix, ir(1))[:n]; wetR = signal.fftconvolve(mix, ir(2))[:n]
L = 0.6 * mix + 0.5 * wetL; R = 0.6 * mix + 0.5 * wetR
st = np.stack([L, R], 1)
f = int(3 * SR); st[:f] *= np.linspace(0, 1, f)[:, None]; st[-f:] *= np.linspace(1, 0, f)[:, None]
st = st / np.max(np.abs(st)) * 0.9
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
print('wrote', out, f'{dur:.1f}s')
