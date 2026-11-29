#!/usr/bin/env python3
"""
PACK ATTACK — Original Athletic Soundtrack & Material-Specific Sound Design Synthesizer
Synthesizes 100% original, royalty-free electronic music & physical packaging foley SFX
using NumPy + SciPy DSP and encodes compact high-quality MP3s via FFmpeg.
"""
import math
import os
import subprocess
import tempfile
import numpy as np
from scipy import signal
import soundfile as sf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(ROOT, "assets", "audio")
os.makedirs(AUDIO_DIR, exist_ok=True)

SR = 44100

def save_mp3(name: str, audio: np.ndarray, bitrate="144k"):
    # Peak-normalize safely to -1.2 dBFS
    peak = np.max(np.abs(audio))
    if peak > 1e-6:
        audio = audio * (0.87 / peak)
    audio = np.clip(audio, -1.0, 1.0).astype(np.float32)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        tmp_wav = tmp.name
    sf.write(tmp_wav, audio, SR)
    out_mp3 = os.path.join(AUDIO_DIR, name)
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", tmp_wav, "-b:a", bitrate, out_mp3],
        check=True
    )
    os.remove(tmp_wav)
    print(f"Encoded {name}: {os.path.getsize(out_mp3)} bytes")

def midi_to_hz(m: float) -> float:
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))

def synth_kick(dur=0.22):
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    freq = 48.0 + 135.0 * np.exp(-t * 34.0)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-t * 11.5)
    click = np.exp(-t * 180.0) * 0.45
    return np.tanh((np.sin(phase) * env + click) * 1.6)

def synth_snare(dur=0.18, seed=1):
    rng = np.random.default_rng(seed)
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    noise = rng.standard_normal(len(t))
    b, a = signal.butter(2, [900 / (SR / 2), 7500 / (SR / 2)], btype="band")
    sn = signal.lfilter(b, a, noise) * np.exp(-t * 20.0)
    body = np.sin(2 * np.pi * (185.0 + 90.0 * np.exp(-t * 45.0)) * t) * np.exp(-t * 28.0)
    return np.tanh((sn * 0.85 + body * 0.65) * 1.4)

def synth_hat(dur=0.065, open_hat=False, seed=2):
    rng = np.random.default_rng(seed)
    d = 0.18 if open_hat else dur
    t = np.linspace(0, d, int(SR * d), endpoint=False)
    noise = rng.standard_normal(len(t))
    b, a = signal.butter(3, 6800 / (SR / 2), btype="high")
    hh = signal.lfilter(b, a, noise) * np.exp(-t * (14.0 if open_hat else 52.0))
    return hh * 0.42

def saw_wave(freq: float, t: np.ndarray, detune=0.004):
    s1 = 2.0 * ((t * freq) % 1.0) - 1.0
    s2 = 2.0 * ((t * freq * (1.0 + detune)) % 1.0) - 1.0
    s3 = 2.0 * ((t * freq * (1.0 - detune)) % 1.0) - 1.0
    return (s1 + s2 + s3) / 3.0

def add_clip(buf: np.ndarray, clip: np.ndarray, idx: int, gain_l=1.0, gain_r=1.0):
    if idx < 0 or idx >= len(buf):
        return
    end = min(len(buf), idx + len(clip))
    n = end - idx
    buf[idx:end, 0] += clip[:n] * gain_l
    buf[idx:end, 1] += clip[:n] * gain_r

# =====================================================================
# 1. MENU ANTHEM: "ELECTRIC EMERALD" (124 BPM, 16 Bars Seamless Loop)
# =====================================================================
def build_music_menu():
    bpm = 124.0
    spb = 60.0 / bpm
    step = spb / 4.0  # 16th note
    bars = 16
    total_steps = bars * 16
    total_samples = int(round(total_steps * step * SR))
    mix = np.zeros((total_samples, 2), dtype=np.float64)

    kick = synth_kick(0.24)
    snare = synth_snare(0.18, 10)
    hat_c = synth_hat(0.055, False, 11)
    hat_o = synth_hat(0.17, True, 12)

    # Progression in F minor Dorian/Funk: Fm7 | Abmaj7 | Bb7 | Db/Eb
    roots = [41, 44, 46, 49]
    chords = [
        [53, 56, 60, 63],
        [56, 60, 63, 67],
        [58, 62, 65, 68],
        [61, 65, 68, 70],
    ]
    arp_scale = [65, 68, 72, 75, 77, 75, 72, 68]

    for s in range(total_steps):
        idx = int(s * step * SR)
        bar = (s // 16) % 4
        s16 = s % 16

        # Punchy break-electro drums
        if s16 in (0, 6, 10) or (bar == 3 and s16 == 14):
            add_clip(mix, kick, idx, 0.85, 0.85)
        if s16 in (4, 12):
            add_clip(mix, snare, idx, 0.65, 0.65)
        if s16 % 2 == 0:
            add_clip(mix, hat_c, idx, 0.35, 0.42)
        elif s16 in (3, 11, 15):
            add_clip(mix, hat_o if s16 == 15 else hat_c, idx, 0.32, 0.26)

        # Funky octave bassline
        if s16 in (0, 2, 3, 6, 8, 10, 13, 14):
            note = roots[bar] + (12 if s16 in (3, 10, 14) else 0)
            dur = step * 0.88
            t = np.linspace(0, dur, int(SR * dur), endpoint=False)
            f = midi_to_hz(note)
            sig = saw_wave(f, t, 0.003) * 0.6 + np.sin(2 * np.pi * f * t) * 0.7
            b, a = signal.butter(2, 420 / (SR / 2), btype="low")
            sig = signal.lfilter(b, a, sig) * np.exp(-t * 7.5)
            add_clip(mix, sig, idx, 0.52, 0.52)

        # Athletic synth brass chord stabs
        if s16 in (0, 3, 6, 12):
            dur = step * (2.5 if s16 in (0, 6) else 1.4)
            t = np.linspace(0, dur, int(SR * dur), endpoint=False)
            c_sig = np.zeros_like(t)
            for m in chords[bar]:
                c_sig += saw_wave(midi_to_hz(m), t, 0.006)
            b, a = signal.butter(2, 2400 / (SR / 2), btype="low")
            c_sig = signal.lfilter(b, a, c_sig / 4.0) * np.exp(-t * 5.0)
            add_clip(mix, c_sig, idx, 0.30, 0.34)

        # Second half (bars 8..15): sparkling Electric Emerald arpeggio
        if s >= 128:
            dur = step * 0.85
            t = np.linspace(0, dur, int(SR * dur), endpoint=False)
            m = arp_scale[s % len(arp_scale)] + (2 if bar == 2 else 0)
            a_sig = saw_wave(midi_to_hz(m), t, 0.005) * np.exp(-t * 14.0)
            b, a = signal.butter(2, 3600 / (SR / 2), btype="low")
            a_sig = signal.lfilter(b, a, a_sig)
            pan_l = 0.24 if s % 2 == 0 else 0.14
            pan_r = 0.14 if s % 2 == 0 else 0.24
            add_clip(mix, a_sig, idx, pan_l, pan_r)

    save_mp3("music_menu.mp3", mix, "144k")

# =====================================================================
# 2. RACE ANTHEM: "TRI OR DIE RUSH" (138 BPM, 24 Bars High-Energy Loop)
# =====================================================================
def build_music_race():
    bpm = 138.0
    spb = 60.0 / bpm
    step = spb / 4.0
    bars = 24
    total_steps = bars * 16
    total_samples = int(round(total_steps * step * SR))
    mix = np.zeros((total_samples, 2), dtype=np.float64)

    kick = synth_kick(0.20)
    snare = synth_snare(0.16, 20)
    hat_c = synth_hat(0.05, False, 21)
    hat_o = synth_hat(0.14, True, 22)

    # High-adrenaline E minor -> C -> D -> B7 progression
    roots = [40, 36, 38, 35]
    lead_melody = [
        64, 67, 71, 74, 76, 74, 71, 67,
        64, 67, 72, 76, 79, 76, 72, 67,
        66, 69, 74, 78, 81, 78, 74, 69,
        63, 66, 71, 75, 78, 76, 75, 71,
    ]

    for s in range(total_steps):
        idx = int(s * step * SR)
        bar = (s // 16) % 4
        section = s // (8 * 16)  # 0: Launch, 1: Sorting Factory Groove, 2: Crushing Descent Peak!
        s16 = s % 16

        # Driving breakbeat / stadium electro drums
        if section == 1:
            # Breakbeat syncopation
            if s16 in (0, 6, 10):
                add_clip(mix, kick, idx, 0.88, 0.88)
        else:
            # Four-on-the-floor + syncopated ghost kicks
            if s16 in (0, 4, 8, 12, 14):
                add_clip(mix, kick, idx, 0.88, 0.88)

        if s16 in (4, 12) or (bar == 3 and s16 in (14, 15)):
            add_clip(mix, snare, idx, 0.68, 0.68)

        add_clip(mix, hat_o if s16 in (2, 6, 10, 14) else hat_c, idx, 0.32, 0.36)

        # Rolling octave bass
        note = roots[bar] + (12 if s16 % 2 == 1 else 0)
        dur = step * 0.92
        t = np.linspace(0, dur, int(SR * dur), endpoint=False)
        f = midi_to_hz(note)
        bsig = saw_wave(f, t, 0.004) * 0.7 + np.sin(2 * np.pi * f * t) * 0.75
        cutoff = 520 + 260 * math.sin(s * 0.12)
        b, a = signal.butter(2, cutoff / (SR / 2), btype="low")
        bsig = signal.lfilter(b, a, bsig) * np.exp(-t * 8.5)
        add_clip(mix, bsig, idx, 0.48, 0.48)

        # Competitive Stadium Lead Hook
        if section in (0, 2) or (section == 1 and s16 in (0, 3, 6, 8, 11, 14)):
            m = lead_melody[(bar * 8) + (s16 // 2)] + (12 if section == 2 and s16 % 4 == 0 else 0)
            if s16 % 2 == 0 or section == 2:
                ldur = step * (1.7 if s16 % 2 == 0 else 0.85)
                lt = np.linspace(0, ldur, int(SR * ldur), endpoint=False)
                lsig = saw_wave(midi_to_hz(m), lt, 0.007) * np.exp(-lt * 8.0)
                b, a = signal.butter(2, 3900 / (SR / 2), btype="low")
                lsig = signal.lfilter(b, a, lsig)
                add_clip(mix, lsig, idx, 0.24, 0.28)

    save_mp3("music_race.mp3", mix, "144k")

# =====================================================================
# 3. MATERIAL-AWARE PACKAGING & GAMEPLAY SFX (Section 32!)
# =====================================================================
def build_sfx():
    rng = np.random.default_rng(2026)

    # Aluminium Can Impact: metallic modal partials + crinkle snap
    t = np.linspace(0, 0.34, int(SR * 0.34), endpoint=False)
    alu = (
        np.sin(2 * np.pi * 640 * t) * np.exp(-t * 22) * 0.5 +
        np.sin(2 * np.pi * 1185 * t) * np.exp(-t * 28) * 0.4 +
        np.sin(2 * np.pi * 2140 * t) * np.exp(-t * 38) * 0.35 +
        np.sin(2 * np.pi * 3490 * t) * np.exp(-t * 50) * 0.25
    )
    crinkle = signal.lfilter(*signal.butter(2, [1800/(SR/2), 8000/(SR/2)], btype="band"), rng.standard_normal(len(t)))
    alu += crinkle * np.exp(-t * 42) * 0.45
    save_mp3("impact_alu.mp3", np.column_stack([alu, alu]), "128k")

    # Glass Bottle / Jar Impact: crystalline high ring + heavy body thud
    t = np.linspace(0, 0.38, int(SR * 0.38), endpoint=False)
    glass = (
        np.sin(2 * np.pi * 1420 * t) * np.exp(-t * 18) * 0.48 +
        np.sin(2 * np.pi * 2680 * t) * np.exp(-t * 24) * 0.36 +
        np.sin(2 * np.pi * 4120 * t) * np.exp(-t * 32) * 0.24 +
        np.sin(2 * np.pi * (160 + 80 * np.exp(-t * 40)) * t) * np.exp(-t * 26) * 0.55
    )
    save_mp3("impact_glass.mp3", np.column_stack([glass, glass]), "128k")

    # Rigid Plastic Pump / Yogurt Impact: hollow tonal pop
    t = np.linspace(0, 0.24, int(SR * 0.24), endpoint=False)
    plast = (
        np.sin(2 * np.pi * (290 + 180 * np.exp(-t * 55)) * t) * np.exp(-t * 26) * 0.7 +
        np.sin(2 * np.pi * 780 * t) * np.exp(-t * 40) * 0.35
    )
    save_mp3("impact_plastic.mp3", np.column_stack([plast, plast]), "128k")

    # Flexible XXL Snack Bag / Foil Impact: crisp pouch rustle + cushion thump
    t = np.linspace(0, 0.30, int(SR * 0.30), endpoint=False)
    rustle = signal.lfilter(*signal.butter(2, 3200/(SR/2), btype="high"), rng.standard_normal(len(t))) * np.exp(-t * 24)
    thump = np.sin(2 * np.pi * (110 + 95 * np.exp(-t * 35)) * t) * np.exp(-t * 22)
    bag = rustle * 0.55 + thump * 0.65
    save_mp3("impact_foil_bag.mp3", np.column_stack([bag, bag]), "128k")

    # Jump SFX: snappy upward arcade spring
    t = np.linspace(0, 0.22, int(SR * 0.22), endpoint=False)
    f = 210 + 460 * (t / 0.22) ** 0.75
    jmp = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11.0)
    save_mp3("jump.mp3", np.column_stack([jmp, jmp]), "128k")

    # Land SFX
    t = np.linspace(0, 0.16, int(SR * 0.16), endpoint=False)
    lnd = np.sin(2 * np.pi * (95 + 110 * np.exp(-t * 45)) * t) * np.exp(-t * 24.0)
    save_mp3("land.mp3", np.column_stack([lnd, lnd]), "128k")

    # Dash SFX: high-speed electric air burst
    t = np.linspace(0, 0.28, int(SR * 0.28), endpoint=False)
    whoosh = signal.lfilter(*signal.butter(2, [600/(SR/2), 5200/(SR/2)], btype="band"), rng.standard_normal(len(t)))
    zap = saw_wave(320, t) * np.exp(-t * 18.0)
    dsh = whoosh * np.sin(np.pi * (t / 0.28)) * 0.7 + zap * 0.45
    save_mp3("dash.mp3", np.column_stack([dsh, dsh]), "128k")

    # Boost Pad Surge SFX
    t = np.linspace(0, 0.55, int(SR * 0.55), endpoint=False)
    bst = np.zeros_like(t)
    for mult in (1.0, 1.25, 1.5, 2.0):
        f = (260 + 520 * (t / 0.55)) * mult
        bst += saw_wave(1.0, np.cumsum(f) / SR) * 0.25
    bst = signal.lfilter(*signal.butter(2, 3800/(SR/2), btype="low"), bst) * np.exp(-t * 4.2)
    save_mp3("boost_pad.mp3", np.column_stack([bst, bst]), "128k")

    # CITEO Sorting Portal Correct SFX (3 ascending bright notes + shimmer!)
    dur = 0.62
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    srt = np.zeros_like(t)
    for idx_n, m in enumerate([64, 68, 71, 76]):
        on = idx_n * 0.085
        mask = (t >= on).astype(float)
        dt = np.maximum(0, t - on)
        srt += mask * (np.sin(2 * np.pi * midi_to_hz(m) * dt) + 0.4 * saw_wave(midi_to_hz(m * 1.0), dt)) * np.exp(-dt * 8.5)
    save_mp3("sort_success.mp3", np.column_stack([srt, srt]), "128k")

    # CITEO Sorting Wrong Stream Warning SFX
    t = np.linspace(0, 0.36, int(SR * 0.36), endpoint=False)
    wr1 = saw_wave(195, t) * (t < 0.16) * np.exp(-t * 10)
    wr2 = saw_wave(155, t) * (t >= 0.16) * np.exp(-np.maximum(0, t - 0.16) * 10)
    wr = signal.lfilter(*signal.butter(2, 1200/(SR/2), btype="low"), wr1 + wr2)
    save_mp3("sort_wrong.mp3", np.column_stack([wr, wr]), "128k")

    # Countdown Beep (3..2..1) & GO!
    t = np.linspace(0, 0.26, int(SR * 0.26), endpoint=False)
    beep = (np.sin(2 * np.pi * 587.33 * t) + 0.35 * saw_wave(587.33, t)) * np.exp(-t * 11.0)
    save_mp3("countdown_beep.mp3", np.column_stack([beep, beep]), "128k")

    t = np.linspace(0, 0.65, int(SR * 0.65), endpoint=False)
    go = (
        np.sin(2 * np.pi * 1174.66 * t) * 0.55 +
        saw_wave(587.33, t) * 0.35 +
        saw_wave(880.0, t) * 0.30
    ) * np.exp(-t * 4.5)
    save_mp3("countdown_go.mp3", np.column_stack([go, go]), "128k")

    # Checkpoint, Respawn, Finish Fanfare, UI Hover/Click, Wind Loop
    t = np.linspace(0, 0.38, int(SR * 0.38), endpoint=False)
    cp = (np.sin(2 * np.pi * 659.25 * t) * (t < 0.12) + np.sin(2 * np.pi * 987.77 * t) * (t >= 0.10)) * np.exp(-t * 7.0)
    save_mp3("checkpoint.mp3", np.column_stack([cp, cp]), "128k")

    t = np.linspace(0, 0.42, int(SR * 0.42), endpoint=False)
    f = 620 - 320 * (t / 0.42)
    rsp = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6.5)
    save_mp3("respawn.mp3", np.column_stack([rsp, rsp]), "128k")

    # Finish Victory Fanfare
    dur = 1.6
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    fan = np.zeros_like(t)
    notes = [(0.0, [64, 68, 71]), (0.18, [64, 68, 71]), (0.36, [66, 69, 73]), (0.56, [68, 71, 76, 80])]
    for on, ms in notes:
        mask = (t >= on).astype(float)
        dt = np.maximum(0, t - on)
        for m in ms:
            fan += mask * saw_wave(midi_to_hz(m), dt, 0.005) * np.exp(-dt * (3.2 if on > 0.5 else 10.0))
    fan = signal.lfilter(*signal.butter(2, 3400/(SR/2), btype="low"), fan)
    save_mp3("finish_fanfare.mp3", np.column_stack([fan, fan]), "144k")

    # UI Hover & Click
    t = np.linspace(0, 0.055, int(SR * 0.055), endpoint=False)
    hov = np.sin(2 * np.pi * 1240 * t) * np.exp(-t * 65.0)
    save_mp3("ui_hover.mp3", np.column_stack([hov, hov]), "128k")

    t = np.linspace(0, 0.095, int(SR * 0.095), endpoint=False)
    clk = (np.sin(2 * np.pi * 880 * t) + np.sin(2 * np.pi * 1760 * t) * 0.6) * np.exp(-t * 42.0)
    save_mp3("ui_click.mp3", np.column_stack([clk, clk]), "128k")

    # Seamless Crushing Descent Wind / Mechanical Rush Loop (2.5s)
    t = np.linspace(0, 2.5, int(SR * 2.5), endpoint=False)
    wnd = signal.lfilter(*signal.butter(2, [280/(SR/2), 2200/(SR/2)], btype="band"), rng.standard_normal(len(t)))
    env = 0.75 + 0.25 * np.sin(2 * np.pi * t / 2.5)
    # Crossfade loop ends smoothly
    wnd = wnd * env
    fade = int(SR * 0.15)
    wnd[:fade] = wnd[:fade] * np.linspace(0, 1, fade) + wnd[-fade:] * np.linspace(1, 0, fade)
    save_mp3("wind_descent.mp3", np.column_stack([wnd, wnd]), "128k")

if __name__ == "__main__":
    build_music_menu()
    build_music_race()
    build_sfx()
