import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

// A Workers Builds checkout may run the build step before invoking Wrangler.
// Only reuse output from this exact CI commit. Local deploys always rebuild.
const sha = process.env.WORKERS_CI_COMMIT_SHA;
const stamp = '.open-next/built-commit';
if (!sha || !existsSync(stamp) || readFileSync(stamp, 'utf8') !== sha ||
    !existsSync('.open-next/worker.js')) {
  execFileSync('npm', ['run', 'build:worker'], { stdio: 'inherit' });
  if (sha) writeFileSync(stamp, sha);
}
