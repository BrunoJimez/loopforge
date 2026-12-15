#!/usr/bin/env python3
"""LoopForge Pedalboard worker.

Reads a WAV file from stdin, runs one of the mastering presets through
Spotify's Pedalboard library and writes the processed WAV to stdout.

Usage:  python pedalboard-worker.py <preset>
Presets: master, club, vocal, lofi, tape

Everything runs locally; no audio leaves the machine.
"""

import sys
import wave

import numpy as np
from pedalboard import (
    Bitcrush,
    Chorus,
    Compressor,
    Distortion,
    Gain,
    HighpassFilter,
    HighShelfFilter,
    LadderFilter,
    Limiter,
    LowShelfFilter,
    PeakFilter,
    Pedalboard,
    Reverb,
)

TARGET_PEAK = 0.95


# ---------------------------------------------------------------- wav io
def read_wav(data: bytes):
    import io

    with wave.open(io.BytesIO(data), "rb") as w:
        channels = w.getnchannels()
        width = w.getsampwidth()
        rate = w.getframerate()
        frames = w.getnframes()
        raw = w.readframes(frames)
    if width == 1:
        x = (np.frombuffer(raw, dtype=np.uint8).astype(np.float32) - 128.0) / 128.0
    elif width == 2:
        x = np.frombuffer(raw, dtype="<i2").astype(np.float32) / 32768.0
    elif width == 3:
        b = np.frombuffer(raw, dtype=np.uint8).reshape(-1, 3).astype(np.int32)
        v = b[:, 0] | (b[:, 1] << 8) | (b[:, 2] << 16)
        v = np.where(v & 0x800000, v - 0x1000000, v)
        x = v.astype(np.float32) / 8388608.0
    elif width == 4:
        x = np.frombuffer(raw, dtype="<i4").astype(np.float32) / 2147483648.0
    else:
        raise ValueError(f"Formato WAV não suportado: {width * 8} bits")
    x = x.reshape(-1, channels)
    return x.T, rate


def write_wav(y, rate: int) -> bytes:
    import io

    y = np.clip(y, -1.0, 1.0)
    pcm = np.round(y.T * 8388607.0).astype(np.int32)
    pcm = np.clip(pcm, -8388608, 8388607)
    b = pcm.astype("<i4").view(np.uint8).reshape(-1, 4)[:, :3]  # 24-bit little endian
    out = io.BytesIO()
    with wave.open(out, "wb") as w:
        w.setnchannels(y.shape[0])
        w.setsampwidth(3)
        w.setframerate(rate)
        w.writeframes(b.tobytes())
    return out.getvalue()


# ---------------------------------------------------------------- presets
def master_board() -> Pedalboard:
    """Reference mastering chain from the ACID MELTDOWN project."""
    return Pedalboard(
        [
            HighpassFilter(cutoff_frequency_hz=22),
            LowShelfFilter(cutoff_frequency_hz=95, gain_db=-3.2, q=0.7),
            PeakFilter(cutoff_frequency_hz=420, gain_db=1.6, q=0.9),
            PeakFilter(cutoff_frequency_hz=1500, gain_db=2.4, q=0.8),
            HighShelfFilter(cutoff_frequency_hz=7000, gain_db=1.8, q=0.7),
            Compressor(threshold_db=-19, ratio=2.0, attack_ms=14, release_ms=200),
            LadderFilter(mode=LadderFilter.Mode.LPF24, cutoff_hz=18500, resonance=0.08),
            Limiter(threshold_db=-1.0, release_ms=120),
        ]
    )


def club_board() -> Pedalboard:
    return Pedalboard(
        [
            HighpassFilter(cutoff_frequency_hz=28),
            LowShelfFilter(cutoff_frequency_hz=85, gain_db=1.6, q=0.8),
            PeakFilter(cutoff_frequency_hz=320, gain_db=-1.2, q=1.0),
            PeakFilter(cutoff_frequency_hz=1000, gain_db=2.0, q=0.9),
            HighShelfFilter(cutoff_frequency_hz=8500, gain_db=2.4, q=0.7),
            Compressor(threshold_db=-16, ratio=2.6, attack_ms=9, release_ms=160),
            LadderFilter(mode=LadderFilter.Mode.LPF24, cutoff_hz=19500, resonance=0.05),
            Limiter(threshold_db=-0.8, release_ms=90),
        ]
    )


def vocal_board() -> Pedalboard:
    return Pedalboard(
        [
            HighpassFilter(cutoff_frequency_hz=90),
            PeakFilter(cutoff_frequency_hz=280, gain_db=-1.8, q=1.0),
            PeakFilter(cutoff_frequency_hz=3200, gain_db=2.4, q=0.9),
            HighShelfFilter(cutoff_frequency_hz=6500, gain_db=1.6, q=0.7),
            Compressor(threshold_db=-22, ratio=3.0, attack_ms=5, release_ms=140),
            Reverb(room_size=0.22, damping=0.65, wet_level=0.08, dry_level=0.92, width=0.8),
            Limiter(threshold_db=-1.2, release_ms=110),
        ]
    )


def lofi_board() -> Pedalboard:
    return Pedalboard(
        [
            HighpassFilter(cutoff_frequency_hz=60),
            Bitcrush(bit_depth=10),
            LadderFilter(mode=LadderFilter.Mode.LPF24, cutoff_hz=3400, resonance=0.25),
            Chorus(rate_hz=0.6, depth=0.18, centre_delay_ms=6.5, feedback=0.0, mix=0.32),
            Compressor(threshold_db=-20, ratio=2.2, attack_ms=18, release_ms=220),
            Gain(gain_db=-1.0),
            Limiter(threshold_db=-1.0, release_ms=140),
        ]
    )


def tape_board() -> Pedalboard:
    return Pedalboard(
        [
            HighpassFilter(cutoff_frequency_hz=35),
            Distortion(drive_db=4.5),
            Chorus(rate_hz=0.45, depth=0.12, centre_delay_ms=9.0, feedback=0.05, mix=0.22),
            LadderFilter(mode=LadderFilter.Mode.LPF24, cutoff_hz=6800, resonance=0.12),
            Compressor(threshold_db=-18, ratio=2.0, attack_ms=22, release_ms=260),
            Gain(gain_db=-1.5),
            Limiter(threshold_db=-1.0, release_ms=130),
        ]
    )


BOARDS = {
    "master": master_board,
    "club": club_board,
    "vocal": vocal_board,
    "lofi": lofi_board,
    "tape": tape_board,
}


def main() -> int:
    preset = sys.argv[1] if len(sys.argv) > 1 else "master"
    build = BOARDS.get(preset)
    if build is None:
        sys.stderr.write(f"Preset desconhecido: {preset}\n")
        return 2
    data = sys.stdin.buffer.read()
    if not data:
        sys.stderr.write("Nenhum WAV recebido no stdin.\n")
        return 2
    y, rate = read_wav(data)
    y = build()(y, rate)
    peak = float(np.max(np.abs(y)) or 0.0)
    if peak > 0:
        y = y * (TARGET_PEAK / peak)
    sys.stdout.buffer.write(write_wav(y, rate))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
