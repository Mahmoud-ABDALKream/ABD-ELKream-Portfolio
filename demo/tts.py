"""More human TTS: Brian multilingual, slower, breath pauses between paragraphs."""
from __future__ import annotations

import asyncio
import random
import subprocess
import sys
from pathlib import Path

import edge_tts
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "out"
NARRATION = ROOT / "narration.txt"
VOICE = "en-US-BrianMultilingualNeural"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()

# Slight rate drift so it doesn't sit on one metronome
RATES = ("-8%", "-11%", "-7%", "-10%", "-9%", "-12%", "-8%", "-10%")
PITCHES = ("-4Hz", "-2Hz", "-5Hz", "-3Hz")


def chunks_from_text(text: str) -> list[str]:
    parts = [p.strip() for p in text.replace("\r\n", "\n").split("\n\n")]
    return [p.replace("\n", " ") for p in parts if p]


async def synth_chunk(text: str, dest: Path, rate: str, pitch: str) -> None:
    communicate = edge_tts.Communicate(text, VOICE, rate=rate, pitch=pitch)
    await communicate.save(str(dest))


def silence_wav(dest: Path, ms: int) -> None:
    # 1kHz-safe silent mp3 via anullsrc
    subprocess.check_call(
        [
            FFMPEG,
            "-y",
            "-f",
            "lavfi",
            "-i",
            "anullsrc=r=24000:cl=mono",
            "-t",
            f"{ms / 1000:.3f}",
            "-q:a",
            "9",
            str(dest),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


async def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    text = NARRATION.read_text(encoding="utf-8")
    chunks = chunks_from_text(text)
    if not chunks:
        raise SystemExit("narration.txt is empty")

    rng = random.Random(21)
    mp3s: list[Path] = []
    for i, chunk in enumerate(chunks):
        part = OUT / f"part_{i:02d}.mp3"
        rate = RATES[i % len(RATES)]
        pitch = PITCHES[i % len(PITCHES)]
        print(f"tts {i + 1}/{len(chunks)} rate={rate} pitch={pitch}")
        await synth_chunk(chunk, part, rate, pitch)
        mp3s.append(part)
        gap_ms = rng.randint(420, 720)
        gap = OUT / f"gap_{i:02d}.mp3"
        silence_wav(gap, gap_ms)
        mp3s.append(gap)

    listing = OUT / "concat.txt"
    listing.write_text(
        "\n".join(f"file '{p.resolve().as_posix()}'" for p in mp3s) + "\n",
        encoding="utf-8",
    )
    dest = OUT / "narration.mp3"
    subprocess.check_call(
        [
            FFMPEG,
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(listing),
            "-c:a",
            "libmp3lame",
            "-q:a",
            "4",
            str(dest),
        ]
    )
    print("WROTE", dest, dest.stat().st_size)


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        sys.exit(130)
