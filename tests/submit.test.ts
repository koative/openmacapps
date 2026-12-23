import { expect, test } from 'bun:test';
import {
  checkRepo,
  isMacBuild,
  readRepo,
  record,
  slugOf,
  type Found,
} from '../src/client/repo-check.ts';
import { licenseInShort } from '../src/lib/licenses.ts';

const found = (over: Partial<Found['repo']> = {}): Found => ({
  repo: {
    full_name: 'acme/NoteBox',
    name: 'NoteBox',
    html_url: 'https://github.com/acme/NoteBox',
    description: 'Notes',
    homepage: '',
    archived: false,
    fork: false,
    pushed_at: new Date().toISOString(),
    license: { spdx_id: 'MIT' },
    ...over,
  },
  releases: [
    {
      tag_name: 'v2',
      draft: false,
      published_at: '2026-12-01T00:00:00Z',
      assets: [{ name: 'NoteBox-win-x64.zip' }, { name: 'NoteBox.dmg' }],
    },
  ],
  licenseUrl: 'https://github.com/acme/NoteBox/blob/main/LICENSE',
});

test('any common way to write a GitHub repository is read', () => {
  for (const text of [
    'https://github.com/acme/note.box/issues?q=1',
    'github.com/acme/note.box',
    ' acme/note.box ',
    'git@github.com:acme/note.box.git',
  ])
    expect(readRepo(text)).toBe('acme/note.box');
  expect(readRepo('https://gitlab.com/acme/notebox')).toBeNull();
  expect(readRepo('NoteBox')).toBeNull();
});

test('Mac builds are told apart from other release files', () => {
  for (const name of [
    'App.dmg',
    'App-2.pkg',
    'app-darwin-arm64.zip',
    'App-macOS.zip',
    'App.app.zip',
  ])
    expect([name, isMacBuild(name)]).toEqual([name, true]);
  for (const name of [
    'app-win.zip',
    'app-linux.tar.gz',
    'source.zip',
    'App.dmg.sha256',
    'app-macos-src.zip',
  ])
    expect([name, isMacBuild(name)]).toEqual([name, false]);
});

test('a complete repository passes, and what is missing is named', () => {
  expect(checkRepo(found()).every(({ state }) => state === 'yes')).toBe(true);
  // An archive may hold a command-line tool, which only a person can tell.
  const archive = found();
  archive.releases[0].assets = [{ name: 'bat-aarch64-apple-darwin.tar.gz' }];
  expect(checkRepo(archive)[1].state).toBe('none');
  const poor = checkRepo({
    ...found({ archived: true, license: null }),
    releases: [],
    licenseUrl: '',
  });
  expect(poor.map(({ state }) => state)).toEqual(['no', 'no', 'no', 'yes']);
});

test('the drafted record quotes text safely and points at the release page', () => {
  const text = record(
    found(),
    { name: 'Note "Box"', category: 'Writing', summary: 'Keeps: notes' },
    '2026-12-23',
  );
  expect(text).toContain('name: "Note \\"Box\\""');
  expect(text).toContain('summary: "Keeps: notes"');
  expect(text).toContain('/releases/latest"');
  expect(slugOf('NoteBox Pro 2')).toBe('note-box-pro-2');
});

test('only plain licenses are summed up', () => {
  expect(licenseInShort('GPL-3.0-or-later')).toContain('must stay open');
  expect(licenseInShort('AGPL-3.0-only')).toContain('network');
  expect(licenseInShort('LGPL-2.1-only')).toContain('links');
  expect(licenseInShort('MIT OR Apache-2.0')).toBe('');
  expect(licenseInShort('FSL-1.1-MIT')).toBe('');
});
