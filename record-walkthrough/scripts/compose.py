"""Build an editable HyperFrames project from one take or two aligned takes."""
import argparse
from dataclasses import dataclass
from html import escape
import json
import math
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory


@dataclass(frozen=True)
class Take:
    path: Path
    width: int
    height: int
    duration: float


def probe(path):
    raw = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=width,height,duration:format=duration", "-of", "json", path,
    ])
    data = json.loads(raw)
    video = next(iter(data["streams"]), {})
    duration = video.get("duration") or data["format"].get("duration")
    if not video or not duration or not math.isfinite(float(duration)) or float(duration) <= 0:
        raise ValueError(f"{path} needs a video stream with a known positive duration")
    return Take(path, video["width"], video["height"], float(duration))


def prepare_clip(take, dest, duration):
    # A common end time keeps the last real result visible in both panes.
    filters = f"fps=30,pad=ceil(iw/2)*2:ceil(ih/2)*2,tpad=stop_mode=clone:stop_duration={duration}"
    subprocess.run([
        "ffmpeg", "-nostdin", "-v", "error", "-i", take.path, "-map", "0:v:0", "-an",
        "-vf", filters, "-t", str(duration), "-c:v", "libx264", "-crf", "16",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart", dest,
    ], check=True)


def composition(takes, labels, duration):
    pane_width = math.ceil(max(t.width for t in takes) / 2) * 2
    pane_height = math.ceil(max(t.height for t in takes) / 2) * 2
    framed = any(labels)
    margin = 18 if framed else 0
    gutter = 12 if framed else 0
    header = 44 if framed else 0
    width = 2 * margin + pane_width * len(takes) + gutter * (len(takes) - 1)
    height = header + pane_height + margin
    elements = []
    for index, (take, label) in enumerate(zip(takes, labels)):
        left = margin + (pane_width + gutter) * index
        if label:
            elements.append(f'<div class="label" style="left:{left}px">{escape(label)}</div>')
        elements.append(
            f'<video id="take-{index}" class="clip" muted playsinline src="assets/take-{index}.mp4" '
            f'data-start="0" data-duration="{duration}" data-track-index="{index}" '
            f'style="left:{left}px;top:{header}px"></video>'
        )
        if duration - take.duration > 0.25:
            elements.append(
                f'<div id="hold-{index}" class="clip hold" data-start="{take.duration}" '
                f'data-duration="{duration - take.duration}" data-track-index="{len(takes) + index}" '
                f'style="right:{width - left - pane_width + 16}px">Last frame</div>'
            )
    content = "\n".join(elements)
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Browser walkthrough</title>
<style>
* {{ box-sizing: border-box }}
body {{ margin: 0; font-family: system-ui, sans-serif; background: #e7e7e4; color: #373735 }}
main {{ position: relative; width: {width}px; height: {height}px; overflow: hidden }}
.label, .hold, video {{ position: absolute }}
.label {{ top: 0; height: {header}px; display: flex; align-items: center;
  font-size: 17px; font-weight: 600; letter-spacing: -.025em }}
.hold {{ top: 13px; font-size: 14px; color: #50504e }}
video {{ width: {pane_width}px; height: {pane_height}px; object-fit: contain;
  box-shadow: {"0 0 0 1px #c7c7c3" if framed else "none"} }}
</style></head><body>
<main id="walkthrough" data-composition-id="walkthrough" data-start="0" data-duration="{duration}"
 data-width="{width}" data-height="{height}" data-fps="30" data-no-timeline>
{content}
</main></body></html>
'''


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", type=Path, help="new output directory")
    parser.add_argument("clips", nargs="+", type=Path, help="one take, or before then after")
    parser.add_argument("--labels", nargs="+", help="one short label per pane")
    args = parser.parse_args()
    if len(args.clips) not in (1, 2):
        parser.error("supply one take or a before/after pair")
    labels = args.labels or ([""] if len(args.clips) == 1 else ["Before", "After"])
    if len(labels) != len(args.clips):
        parser.error("supply one label per clip")
    if args.project.exists():
        parser.error("choose a new project directory")
    takes = [probe(path) for path in args.clips]
    duration = math.ceil(max(t.duration for t in takes) * 30) / 30
    args.project.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=args.project.parent) as temporary:
        project = Path(temporary) / "project"
        assets = project / "assets"
        assets.mkdir(parents=True)
        for index, take in enumerate(takes):
            prepare_clip(take, assets / f"take-{index}.mp4", duration)
        (project / "index.html").write_text(composition(takes, labels, duration), encoding="utf-8")
        project.rename(args.project)


if __name__ == "__main__":
    main()
