# Capture and render

The capture and render steps meet at ordinary video files. The example records with Playwright 1.64+ and Chromium. If you already have footage, go straight to [Compose and render](#compose-and-render) with the paths to your clips.

The local render uses Node 22.19+, the HyperFrames CLI, Python 3, FFmpeg with libx264, and ffprobe. To set up both steps in an empty scratch folder with FFmpeg and ffprobe already on PATH, run

```sh
npm init -y
npm install playwright@1.65.2 hyperframes@0.10.29
npx playwright install chromium
```

Export `SKILL_DIR` in the shell running the capture, for example `export SKILL_DIR=/absolute/path/to/browser-walkthrough`. Run the commands below from the scratch folder.

## Drive the take

Adapt this `record.mjs` to the supplied flow. Pass one URL for a walkthrough or two URLs in before/after order. The driver creates a new `takes/` directory. Choose a fresh path for a retake.

```js
import { chromium } from "playwright";
import { join } from "node:path";
import { setTimeout as hold } from "node:timers/promises";
import { pathToFileURL } from "node:url";

const driver = pathToFileURL(join(process.env.SKILL_DIR, "scripts/record.mjs"));
const { recordWalkthrough } = await import(driver.href);
const browser = await chromium.launch();
try {
  await recordWalkthrough(browser, {
    takes: process.argv.slice(2).map(url => ({ url })),
    directory: "takes",
    viewport: { width: 960, height: 640 },
    prepare: page => page.getByRole("button", { name: "Filter" }).waitFor(),
    walk: async each => {
      const filter = page => page.getByRole("button", { name: "Filter" });
      await each(page => page.keyboard.press("Tab"));
      await hold(900);
      await each(async page => {
        const target = filter(page);
        await target.scrollIntoViewIfNeeded();
        const box = await target.boundingBox();
        if (box) await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 16 });
        await target.hover();
      });
      await hold(900);
      await each(page => filter(page).click({ delay: 150 }));
      await hold(650);
      await each(page => page.getByRole("textbox").pressSequentially("fern", { delay: 110 }));
      await hold(900);
      await each(page => page.keyboard.press("Escape"));
    },
  });
} finally {
  await browser.close();
}
```

```sh
node record.mjs "$BEFORE_URL" "$AFTER_URL"
```

`prepare(page, side)` runs before the camera starts. A take can supply Playwright `contextOptions`, such as its own `storageState` or locale. `each((page, side) => …)` starts a step in all panes and waits for all actions to finish. Use `side` (`before`, `after` or `walkthrough`) when locators differ.

Playwright waits for actionability separately in each pane. For a latency comparison, wait until both controls are ready (e.g. `await each(page => filter(page).click({ trial: true }))`) before the timed input. Check the actual click frames in the export. For flows that must run sequentially, align on the same visible input when editing.

The driver installs [capture-cues.js](../scripts/capture-cues.js) before navigation. Its cursor follows the mouse and takes the hand or I-beam shape when the hovered element requests it. A contact ring appears on pointer-down and clears on release. The short mouse-down in the example lets the ring register before a click opens another document. For a timing-sensitive gesture, keep the original timing. Touch gets the contact mark alone. Set `contextOptions: { reducedMotion: "reduce" }` on a take to record the reduced-motion treatment for both the page and the cues.

Each navigation key or modifier has its own keycap. Chords appear together on key-down and stay readable for a second after release. Normal typing shows in the field itself. The overlays ignore pointer input. Use real locator or keyboard actions. Setting DOM properties directly can skip the events and the product behavior you meant to film.

To reuse an existing Playwright scenario, install the same file with `context.addInitScript({ path })` before opening the page. Start `page.screencast` after setup and stop it after the result hold. With older Playwright, set `recordVideo: { dir, size: viewport }` when creating the context, close the context to finalize the video, and trim the lead-in. A popup is a new page with its own recording. A page capture excludes browser chrome and OS dialogs. Use a window recorder for steps that depend on those surfaces.

## Compose and render

The composer takes one clip or a pair of clips that already agree on when the first action happens. For separate recordings, find that action in both source clips and trim the setup while leaving the same lead-in. Preserve any difference in the time between input and response.

```sh
python3 "$SKILL_DIR/scripts/compose.py" comparison takes/before.webm takes/after.webm
npx hyperframes lint comparison
npx hyperframes render comparison --output "$PWD/walkthrough.mp4"
```

If the composer finds FFmpeg but HyperFrames reports it missing, set `HYPERFRAMES_FFMPEG_PATH` and `HYPERFRAMES_FFPROBE_PATH` to the absolute paths of the two executables and rerun the render.

For one take use `python3 "$SKILL_DIR/scripts/compose.py" comparison takes/walkthrough.webm`. For custom headings append `--labels "Released" "Proposed"` when composing a pair. Choose a new project directory each time. The generated `index.html` and `assets/` form an editable HyperFrames project. It fits each recording inside its pane, keeps the pixels at their native aspect ratio, and holds the last real frame of a shorter take. A “Last frame” label identifies holds longer than a quarter second. This recipe produces a silent video.

Probe the export and decode stills at the actual action times. This example samples just after a shortcut at 4.2 seconds.

```sh
ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,duration -of json walkthrough.mp4
ffmpeg -v error -ss 4.3 -i walkthrough.mp4 -frames:v 1 shortcut.png
```

Play the export or inspect a short decoded sequence across the interaction. Check the ring and keycaps against the actual change in the page. The two amber corners mark DOM focus. Read the control’s own outline between them when comparing focus styling.
