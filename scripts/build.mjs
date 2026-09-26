/**
 * Production build with a narrow retry.
 *
 * On Windows, React Router's pre-render step occasionally loses a request to
 * its internal preview server ("Prerender: Request failed for /404/: " with an
 * empty reason — a local socket issue, not a rendering error). The page itself
 * renders correctly on retry, so we retry ONLY that specific failure, up to
 * twice. Any other build error fails immediately.
 */
import { spawnSync } from "node:child_process";

const MAX_ATTEMPTS = 3;

for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
  const run = spawnSync("npx", ["react-router", "build"], { encoding: "utf8", shell: true });
  process.stdout.write(run.stdout ?? "");
  process.stderr.write(run.stderr ?? "");
  if (run.status === 0) process.exit(0);

  const output = `${run.stdout}\n${run.stderr}`;
  const transient = /Prerender: Request (failed|timed out) for \S+: *(\n|$)/.test(output);
  if (!transient || attempt === MAX_ATTEMPTS) process.exit(run.status ?? 1);
  console.warn(`\nbuild: transient pre-render request failure — retrying (${attempt + 1}/${MAX_ATTEMPTS})…\n`);
}
