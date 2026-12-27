#!/usr/bin/env node
// Runs every check for this repository and reports each one, even after one
// fails. Exit 0 when all pass, 1 when any fails, 2 on a usage error.
//
//   node scripts/check-plugins.mjs --base <commit>
//
// The checks read the working tree, so they cover uncommitted and untracked
// files as well as commits since <base>. Only `version bump` compares with
// <base>; every other check covers every file, changed or not.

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

// Tracked and untracked files, relative to the root with `/`, that exist.
let repoFileCache;
function repoFiles() {
  repoFileCache ??= [
    ...new Set(git('ls-files', '--cached', '--others', '--exclude-standard', '-z').split('\0')),
  ].filter((path) => path && isFile(join(root, path)));
  return repoFileCache;
}

function isFile(path) {
  return existsSync(path) && statSync(path).isFile();
}

function isInside(path, dir) {
  return path === dir || path.startsWith(dir + sep);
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

// The lines of a Markdown file, each marked when it belongs to a code fence,
// the fence markers included.
function fencedLines(text) {
  let fence = null;
  return text.split('\n').map((line) => {
    const marker = line.match(/^\s*(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1].startsWith(fence)) fence = null;
      return { line, fenced: true, marker: true };
    }
    return { line, fenced: Boolean(fence), marker: false };
  });
}

function proseLines(text) {
  return fencedLines(text).map(({ line, fenced }) => (fenced ? '' : line.replace(/`[^`]*`/g, '')));
}

// Every Markdown link in a file, outside code. A link with a scheme is
// `external` and has no `resolved` path.
function linksIn(file) {
  return proseLines(readFileSync(file, 'utf8')).flatMap((line, index) =>
    [...line.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((match) => {
      const target = match[1];
      const link = { target, line: index + 1, external: /^[a-z]+:/i.test(target) };
      if (link.external) return link;
      const [pathPart, anchor] = target.split('#');
      return { ...link, anchor, resolved: pathPart ? resolve(dirname(file), pathPart) : file };
    }),
  );
}

// What is wrong with a path and anchor that must exist, or undefined.
function missing(resolved, anchor) {
  if (!existsSync(resolved)) return 'which does not exist';
  if (anchor && resolved.endsWith('.md') && !anchorsOf(resolved).has(anchor)) {
    return `which has no heading #${anchor}`;
  }
  return undefined;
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
      for (const { target, line, external, resolved, anchor } of linksIn(file)) {
        const at = `${where}:${line}`;
        if (external) {
          if (forbiddenHosts.some((host) => host.test(target))) {
            problems.push(`${at} links to ${target}, outside this marketplace`);
          }
          continue;
        }
        if (!isInside(resolved, pluginRoot)) {
          problems.push(`${at} links to ${target}, outside plugins/${name}`);
          continue;
        }
        const wrong = missing(resolved, anchor);
        if (wrong) problems.push(`${at} links to ${target}, ${wrong}`);
      }
    }
  }
  return problems;
});

// The raw text between the leading `---` lines, or '' without frontmatter.
function frontmatter(text) {
  return text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?(?:\n|$)/)?.[1] ?? '';
}

// One top-level key's raw value with its indented and `- ` continuation lines,
// and the file line the key is on; undefined when the key is absent.
function frontmatterEntry(text, key) {
  const lines = frontmatter(text).split('\n');
  const start = lines.findIndex((line) => line.startsWith(`${key}:`));
  if (start === -1) return undefined;
  const value = [lines[start].slice(key.length + 1)];
  for (const line of lines.slice(start + 1)) {
    if (!/^(\s|- )/.test(line)) break;
    value.push(line);
  }
  return { value: value.join('\n'), line: start + 2 };
}

function scalar(text, key) {
  return frontmatterEntry(text, key)?.value.trim().replace(/^(["'])(.*)\1$/, '$2');
}

function readRepo(path) {
  return readFileSync(join(root, path), 'utf8');
}

// The skill folder of a repository path, or undefined outside one.
function skillOf(path) {
  const match = path.match(/^plugins\/([^/]+)\/skills\/([^/]+)\//);
  return match ? { plugin: match[1], name: match[2], key: `${match[1]}/${match[2]}` } : undefined;
}

function skillFiles() {
  return repoFiles().filter((path) => /^plugins\/[^/]+\/skills\/[^/]+\/SKILL\.md$/.test(path));
}

function agentFiles() {
  return repoFiles().filter((path) => /^plugins\/[^/]+\/agents\/[^/]+\.md$/.test(path));
}

function agents() {
  return agentFiles().flatMap((path) => {
    const name = scalar(readRepo(path), 'name');
    return name ? [{ plugin: path.split('/')[1], name }] : [];
  });
}

// The repository paths a file links to that are existing files.
function linkedFiles(path) {
  return linksIn(join(root, path))
    .filter(({ external, resolved }) => !external && isInside(resolved, root) && isFile(resolved))
    .map(({ resolved }) => relative(root, resolved).split(sep).join('/'));
}

// 5. A SKILL.md and the references it leads to stay within their size budget.
const SKILL_LIMIT = 16384;
const REFERENCE_LIMIT = 20480;

check('size limits', () => {
  const problems = [];
  function measure(path, kind, limit) {
    const { size } = statSync(join(root, path));
    if (size > limit) {
      problems.push(`${path} is ${size} bytes, over the ${kind} limit of ${limit} bytes`);
    }
  }
  const queue = skillFiles();
  const seen = new Set(queue);
  for (const path of queue) {
    if (path.endsWith('/SKILL.md')) measure(path, 'SKILL.md', SKILL_LIMIT);
    else measure(path, 'reference', REFERENCE_LIMIT);
    if (!path.endsWith('.md')) continue;
    for (const target of linkedFiles(path)) {
      if (seen.has(target) || /(^|\/)SKILL\.md$/.test(target)) continue;
      seen.add(target);
      queue.push(target);
    }
  }
  return problems;
});

// 6. A plugin-qualified name is a skill or agent of that plugin.
check('plugin-qualified names', () => {
  const problems = [];
  const skills = new Set(skillFiles().map((path) => `${skillOf(path).plugin}:${skillOf(path).name}`));
  const names = new Set([...skills, ...agents().map(({ plugin, name }) => `${plugin}:${name}`)]);
  // A `/` before the plugin name is part of a path unless it opens a slash command.
  const qualified = new RegExp(
    `(?<![\\w-])(?<![\\w.~*>}/-]/)(${pluginNames.join('|')}):([a-z0-9][a-z0-9-]*)`,
    'g',
  );
  for (const path of repoFiles().filter((file) => /\.(md|ya?ml|json)$/.test(file))) {
    const text = readRepo(path);
    text.split('\n').forEach((line, index) => {
      for (const match of line.matchAll(qualified)) {
        const [found] = match;
        if (names.has(found)) continue;
        const rest = line.slice(match.index + found.length);
        if (found.endsWith('-') && rest.startsWith('...')) {
          if ([...names].some((name) => name.startsWith(found))) continue;
        }
        problems.push(`${path}:${index + 1} names ${found}, which is no skill or agent`);
      }
    });
    if (!/^(plugins\/[^/]+|\.claude)\/agents\/[^/]+\.md$/.test(path)) continue;
    const preloaded = frontmatterEntry(text, 'skills');
    preloaded?.value.split('\n').forEach((line, index) => {
      for (const [found] of line.matchAll(qualified)) {
        if (names.has(found) && !skills.has(found)) {
          problems.push(`${path}:${preloaded.line + index} preloads ${found}, which is not a skill`);
        }
      }
    });
  }
  return problems;
});

// The first sentence that starts with `Shared by` before the first `## `
// heading, or undefined.
function sharedSentence(text) {
  const preamble = [];
  for (const { line, fenced } of fencedLines(text)) {
    if (!fenced && line.startsWith('## ')) break;
    preamble.push(fenced || /^#\s/.test(line) ? '' : line);
  }
  const match = preamble
    .join('\n')
    .match(/(?:^|[.!?]\s+|\n[ \t\r]*\n)\s*(Shared\s+by\b[\s\S]*?(?:\.(?=\s|$)|$))/);
  return match?.[1];
}

// 7. A reference that another skill links names every skill that links it.
check('shared references', () => {
  const problems = [];
  const linkers = new Map();
  for (const path of repoFiles().filter((file) => file.endsWith('.md'))) {
    const from = skillOf(path);
    if (!from) continue;
    for (const target of linkedFiles(path)) {
      if (!skillOf(target) || target.endsWith('/SKILL.md')) continue;
      if (!linkers.has(target)) linkers.set(target, new Map());
      linkers.get(target).set(from.key, from.name);
    }
  }
  for (const [target, skills] of linkers) {
    const owner = skillOf(target).key;
    if (![...skills.keys()].some((key) => key !== owner)) continue;
    const sentence = sharedSentence(readRepo(target));
    if (!sentence) {
      problems.push(`${target} is linked by another skill and has no "Shared by" sentence`);
      continue;
    }
    const named = new Set(
      [...sentence.matchAll(/`([^`]+)`/g)].map((match) => match[1].replace(/^[^:]*:/, '')),
    );
    for (const name of new Set(skills.values())) {
      if (!named.has(name)) {
        problems.push(`${target} is linked by the ${name} skill, which "Shared by" does not name`);
      }
    }
  }
  return problems;
});

// `**` crosses folders; `*` and `?` do not.
function patternToRegExp(pattern) {
  const source = pattern.replace(/\*\*\/|\*\*|\*|\?|[.+^${}()|[\]\\]/g, (part) => {
    if (part === '**/') return '(?:.*/)?';
    if (part === '**') return '.*';
    if (part === '*') return '[^/]*';
    if (part === '?') return '[^/]';
    return `\\${part}`;
  });
  return new RegExp(`^${source}$`);
}

// The problems with the paths named among the space-separated words of `text`.
function pathProblems(text, at) {
  return text.split(/\s+/).flatMap((word) => {
    const token = word.replace(/^["']+/, '').replace(/["'.,;:!?)\]]+$/, '');
    if (/[:<]/.test(token) || /^[/-]/.test(token)) return [];
    const [path, anchor] = token.split('#');
    if (!token.includes('/') && !/\.(md|mjs|js|json|ya?ml|sh)$/.test(path)) return [];
    if (path.includes('*')) {
      const pattern = patternToRegExp(path);
      return repoFiles().some((file) => pattern.test(file))
        ? []
        : [`${at} names ${token}, which matches no file`];
    }
    const wrong = missing(resolve(root, path), anchor);
    return wrong ? [`${at} names ${token}, ${wrong}`] : [];
  });
}

// The code spans and fence lines of a Markdown file, and its `@path` imports.
function codeAndImports(text) {
  const code = [];
  const imports = [];
  let paragraph = [];
  let first = 1;
  function flush() {
    const joined = paragraph.join('\n');
    const span = /(?<!`)(`+)(?!`)([\s\S]*?[^`])\1(?!`)/g;
    for (const match of joined.matchAll(span)) {
      const line = first + joined.slice(0, match.index).split('\n').length - 1;
      code.push({ line, text: match[2] });
    }
    joined
      .replace(span, (found) => found.replace(/[^\n]/g, ' '))
      .split('\n')
      .forEach((line, index) => {
        for (const match of line.matchAll(/(?<!\S)@(\S+)/g)) {
          const target = match[1].replace(/[.,;:!?)\]]+$/, '');
          if (/[./]/.test(target)) imports.push({ line: first + index, target });
        }
      });
    paragraph = [];
  }
  fencedLines(text).forEach(({ line, fenced, marker }, index) => {
    if (fenced || line.trim() === '') {
      flush();
      if (fenced && !marker) code.push({ line: index + 1, text: line });
      return;
    }
    if (paragraph.length === 0) first = index + 1;
    paragraph.push(line);
  });
  flush();
  return { code, imports };
}

// 8. Guidance outside plugins/ links to and names paths that exist.
check('repository guidance', () => {
  const problems = [];
  for (const path of repoFiles()) {
    if (!path.endsWith('.md') || path.startsWith('plugins/')) continue;
    for (const { target, line, external, resolved, anchor } of linksIn(join(root, path))) {
      if (external) continue;
      const wrong = isInside(resolved, root) ? missing(resolved, anchor) : 'outside the repository';
      if (wrong) problems.push(`${path}:${line} links to ${target}, ${wrong}`);
    }
  }
  for (const path of ['AGENTS.md', 'CLAUDE.md']) {
    if (!repoFiles().includes(path)) continue;
    const { code, imports } = codeAndImports(readRepo(path));
    for (const { line, text } of code) problems.push(...pathProblems(text, `${path}:${line}`));
    for (const { line, target } of imports) {
      if (!existsSync(resolve(root, target))) {
        problems.push(`${path}:${line} imports ${target}, which does not exist`);
      }
    }
  }
  const profile = '.agents/orchestration.yml';
  if (repoFiles().includes(profile)) {
    readRepo(profile)
      .split('\n')
      .forEach((line, index) => {
        const value = line.replace(/(^|\s)#.*$/, '');
        problems.push(...pathProblems(value, `${profile}:${index + 1}`));
      });
  }
  return problems;
});

// 9. The README names every plugin, skill and agent, and scenario IDs are unique.
check('README names and scenario IDs', () => {
  const problems = [];
  const spans = new Set(
    fencedLines(readRepo('README.md'))
      .filter(({ fenced }) => !fenced)
      .flatMap(({ line }) => [...line.matchAll(/`([^`]+)`/g)].map((match) => match[1].trim())),
  );
  function requireName(kind, plugin, name) {
    const forms = [name, `${plugin}:${name}`, `/${plugin}:${name}`];
    if (!forms.some((form) => spans.has(form))) {
      problems.push(`README.md does not name the ${kind} \`${name}\` of ${plugin}`);
    }
  }
  for (const plugin of pluginNames) {
    if (!spans.has(plugin)) problems.push(`README.md does not name the plugin \`${plugin}\``);
  }
  for (const path of skillFiles()) {
    if (scalar(readRepo(path), 'user-invocable') === 'false') continue;
    requireName('skill', skillOf(path).plugin, skillOf(path).name);
  }
  for (const { plugin, name } of agents()) requireName('agent', plugin, name);

  const ids = new Map();
  for (const path of repoFiles().filter((file) => /(^|\/)scenarios\.md$/.test(file))) {
    fencedLines(readRepo(path)).forEach(({ line, fenced }, index) => {
      const cell = fenced ? undefined : line.match(/^\s*\|([^|]*)\|/)?.[1].trim();
      if (!cell || !/^[A-Z][A-Z0-9]*-\d+[a-z]?$/.test(cell)) return;
      const at = `${path}:${index + 1}`;
      if (ids.has(cell)) problems.push(`${at} uses scenario ID ${cell}, already used at ${ids.get(cell)}`);
      else ids.set(cell, at);
    });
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
