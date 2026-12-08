#!/usr/bin/env node
// Runs every check for this repository and reports each one, even after one
// fails. Exit 0 when all pass, 1 when any fails, 2 on a usage error.
//
//   node scripts/check-plugins.mjs --base <commit>
//
// The checks read the working tree, so they cover uncommitted and untracked
// files as well as commits since <base>.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, normalize, relative, resolve, sep } from 'node:path';

const root = resolve(dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2);
const baseIndex = args.indexOf('--base');
const base = baseIndex === -1 ? undefined : args[baseIndex + 1];
if (!base) {
  console.error('usage: node scripts/check-plugins.mjs --base <commit>');
  process.exit(2);
}

function git(...gitArgs) {
  return execFileSync('git', gitArgs, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

try {
  git('rev-parse', '--verify', `${base}^{commit}`);
} catch {
  console.error(`--base ${base} is not a commit in this repository`);
  process.exit(2);
}

const pluginsDir = join(root, 'plugins');
const pluginNames = readdirSync(pluginsDir).filter((name) =>
  statSync(join(pluginsDir, name)).isDirectory(),
);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

const results = [];
function check(name, run) {
  try {
    const problems = run();
    results.push({ name, problems });
  } catch (error) {
    results.push({ name, problems: [`could not run: ${error.message.split('\n')[0]}`] });
  }
}

// 1. Claude Code's own validator, on the marketplace and on each plugin.
check('claude plugin validate', () => {
  const problems = [];
  const targets = [['.'], ...pluginNames.map((name) => ['--strict', join('plugins', name)])];
  for (const target of targets) {
    try {
      execFileSync('claude', ['plugin', 'validate', ...target], {
        cwd: root,
        encoding: 'utf8',
        stdio: 'pipe',
      });
    } catch (error) {
      if (error.code === 'ENOENT') throw new Error('the claude CLI is not installed');
      const output = `${error.stdout ?? ''}${error.stderr ?? ''}`.trim();
      problems.push(`${target.join(' ')}: ${output.split('\n').slice(-8).join(' | ')}`);
    }
  }
  return problems;
});

// 2. The marketplace lists every plugin folder once, under its own name.
check('marketplace entries', () => {
  const problems = [];
  const marketplace = readJson(join(root, '.claude-plugin', 'marketplace.json'));
  const listed = new Map();
  for (const entry of marketplace.plugins ?? []) {
    if (listed.has(entry.name)) problems.push(`${entry.name} is listed twice`);
    listed.set(entry.name, entry);
  }
  for (const name of pluginNames) {
    const manifestPath = join(pluginsDir, name, '.claude-plugin', 'plugin.json');
    if (!existsSync(manifestPath)) {
      problems.push(`plugins/${name} has no .claude-plugin/plugin.json`);
      continue;
    }
    const manifest = readJson(manifestPath);
    if (manifest.name !== name) {
      problems.push(`plugins/${name}/.claude-plugin/plugin.json names "${manifest.name}"`);
    }
    const entry = listed.get(name);
    if (!entry) problems.push(`plugins/${name} is not in .claude-plugin/marketplace.json`);
    else if (normalize(entry.source) !== normalize(`./plugins/${name}`)) {
      problems.push(`marketplace entry ${name} has source ${entry.source}`);
    }
  }
  for (const name of listed.keys()) {
    if (!pluginNames.includes(name)) problems.push(`marketplace lists ${name}, which has no folder`);
  }
  return problems;
});

// 3. A plugin whose files changed since the base has a higher version.
function changedPaths() {
  const tracked = git('diff', '--name-only', base).split('\n');
  const untracked = git('ls-files', '--others', '--exclude-standard').split('\n');
  return [...tracked, ...untracked].filter(Boolean);
}

function compareVersions(a, b) {
  const pa = a.split(/[.-]/).map(Number);
  const pb = b.split(/[.-]/).map(Number);
  for (let i = 0; i < 3; i += 1) {
    if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) - (pb[i] ?? 0);
  }
  return 0;
}

check('version bump', () => {
  const problems = [];
  const changed = new Set(
    changedPaths()
      .filter((path) => path.startsWith('plugins/'))
      .map((path) => path.split('/')[1]),
  );
  for (const name of changed) {
    const manifestPath = join(pluginsDir, name, '.claude-plugin', 'plugin.json');
    if (!existsSync(manifestPath)) continue;
    const headVersion = readJson(manifestPath).version;
    let baseVersion;
    try {
      baseVersion = JSON.parse(
        git('show', `${base}:plugins/${name}/.claude-plugin/plugin.json`),
      ).version;
    } catch {
      continue;
    }
    if (!headVersion) problems.push(`plugins/${name} has no version`);
    else if (compareVersions(headVersion, baseVersion) <= 0) {
      problems.push(`plugins/${name} changed but its version is still ${headVersion}`);
    }
  }
  return problems;
});

// 4. Links in plugin Markdown stay inside their plugin and resolve.
function slug(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/`/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

function proseLines(text) {
  const lines = text.split('\n');
  let fence = null;
  return lines.map((line) => {
    const marker = line.match(/^\s*(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1].startsWith(fence)) fence = null;
      return '';
    }
    return fence ? '' : line.replace(/`[^`]*`/g, '');
  });
}

const anchorCache = new Map();
function anchorsOf(path) {
  if (!anchorCache.has(path)) {
    const seen = new Map();
    const anchors = new Set();
    for (const line of proseLines(readFileSync(path, 'utf8'))) {
      const heading = line.match(/^#{1,6}\s+(.*)$/);
      if (!heading) continue;
      const id = slug(heading[1]);
      const count = seen.get(id) ?? 0;
      anchors.add(count === 0 ? id : `${id}-${count}`);
      seen.set(id, count + 1);
    }
    anchorCache.set(path, anchors);
  }
  return anchorCache.get(path);
}

const forbiddenHosts = [/notion\.(so|site)/i, /github\.com\/pathableai-org\//i];

check('plugin links', () => {
  const problems = [];
  for (const name of pluginNames) {
    const pluginRoot = join(pluginsDir, name);
    for (const file of walk(pluginRoot).filter((path) => path.endsWith('.md'))) {
      const where = relative(root, file);
      proseLines(readFileSync(file, 'utf8')).forEach((line, index) => {
        for (const match of line.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
          const target = match[1];
          const at = `${where}:${index + 1}`;
          if (/^[a-z]+:/i.test(target)) {
            if (forbiddenHosts.some((host) => host.test(target))) {
              problems.push(`${at} links to ${target}, outside this marketplace`);
            }
            continue;
          }
          const [pathPart, anchor] = target.split('#');
          const resolved = pathPart ? resolve(dirname(file), pathPart) : file;
          if (resolved !== pluginRoot && !resolved.startsWith(pluginRoot + sep)) {
            problems.push(`${at} links to ${target}, outside plugins/${name}`);
            continue;
          }
          if (!existsSync(resolved)) {
            problems.push(`${at} links to ${target}, which does not exist`);
            continue;
          }
          if (anchor && resolved.endsWith('.md') && !anchorsOf(resolved).has(anchor)) {
            problems.push(`${at} links to ${target}, which has no heading #${anchor}`);
          }
        }
      });
    }
  }
  return problems;
});

let failed = 0;
for (const { name, problems } of results) {
  if (problems.length === 0) {
    console.log(`PASS ${name}`);
  } else {
    failed += 1;
    console.log(`FAIL ${name}`);
    for (const problem of problems) console.log(`  - ${problem}`);
  }
}
console.log(`${results.length - failed} of ${results.length} checks passed`);
process.exit(failed === 0 ? 0 : 1);
