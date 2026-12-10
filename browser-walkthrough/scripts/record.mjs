import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as hold } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const cues = fileURLToPath(new URL("./capture-cues.js", import.meta.url));

// The caller owns the browser and describes the app-specific actions.
export async function recordWalkthrough(browser, {
  takes, directory, viewport = { width: 960, height: 640 }, prepare, walk,
}) {
  if (takes.length !== 1 && takes.length !== 2) {
    throw new Error("Supply a single take, or the before and after takes in that order.");
  }
  const sides = takes.length === 1 ? ["walkthrough"] : ["before", "after"];
  await mkdir(directory);
  const contexts = [];
  const pages = [];
  const each = async action => {
    const results = await Promise.allSettled(pages.map(async (page, i) => action(page, sides[i])));
    const failed = results.find(result => result.status === "rejected");
    if (failed) throw failed.reason;
  };
  try {
    for (const [i, take] of takes.entries()) {
      const context = await browser.newContext({ ...take.contextOptions, viewport, deviceScaleFactor: 1 });
      contexts.push(context);
      await context.addInitScript({ path: cues });
      const page = await context.newPage();
      await page.goto(take.url);
      if (prepare) await prepare(page, sides[i]);
      pages.push(page);
    }
    await each((page, side) => page.screencast.start({
      path: join(directory, side + ".webm"), size: viewport, fps: 30,
    }));
    try {
      await hold(650);
      await walk(each);
      await hold(1200);
    } finally {
      await each(page => page.screencast.stop());
    }
  } finally {
    await Promise.all(contexts.map(context => context.close()));
  }
}
