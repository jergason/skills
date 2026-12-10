# Capture and render

In a scratch directory, set `SKILL_DIR` to the absolute path of the installed skill. The recipe uses Node 22.19+, Python 3, FFmpeg with libx264, and ffprobe.

```sh
npm install playwright@1.65.2 hyperframes@0.10.29
npx playwright install chromium
```

## Record

Save this as `record.mjs` and adapt the actions. Pass one URL for a walkthrough or two in before/after order. Use a fresh output directory for each take or pair.

```js
import { chromium } from "playwright";
import { join } from "node:path";
import { setTimeout as hold } from "node:timers/promises";
import { pathToFileURL } from "node:url";

const driver = pathToFileURL(join(process.env.SKILL_DIR, "scripts/record.mjs"));
const { recordWalkthrough } = await import(driver.href);
const filter = page => page.getByRole("button", { name: "Filter" });
const browser = await chromium.launch();
try {
  await recordWalkthrough(browser, {
    takes: process.argv.slice(2).map(url => ({ url })),
    directory: "takes",
    prepare: page => filter(page).waitFor(),
    walk: async each => {
      await each(page => filter(page).hover());
      await hold(700);
      await each(page => filter(page).click());
    },
  });
} finally {
  await browser.close();
}
```

```sh
node record.mjs "$BEFORE_URL" "$AFTER_URL"
```

`prepare` runs off camera. Each take accepts Playwright `contextOptions`, including `storageState`. `each((page, side) => …)` waits for both panes before advancing. For latency comparisons, wait for both targets to be actionable before sending input and check the click frames. Use a window recorder for browser chrome or OS dialogs.

## Export the recording

Pass the WebMs written by the recorder to a fresh HyperFrames project. For a single build, pass only `takes/walkthrough.webm`.

```sh
python3 "$SKILL_DIR/scripts/compose.py" comparison takes/before.webm takes/after.webm
npx hyperframes lint comparison
npx hyperframes render comparison --output "$PWD/walkthrough.mp4"
```

The export is silent. If HyperFrames can't find FFmpeg or ffprobe, set `HYPERFRAMES_FFMPEG_PATH` and `HYPERFRAMES_FFPROBE_PATH` to their absolute paths.
