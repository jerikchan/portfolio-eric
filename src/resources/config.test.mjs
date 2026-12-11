import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';

import * as config from './config.ts';

const configModuleURL = new URL('./config.ts', import.meta.url).href;

function loadExportedBaseURL(envOverrides) {
  const env = { ...process.env };
  delete env.NEXT_PUBLIC_SITE_URL;
  delete env.CF_PAGES;
  delete env.CF_PAGES_BRANCH;
  delete env.CF_PAGES_URL;
  Object.assign(env, envOverrides);

  return execFileSync(
    process.execPath,
    [
      '--experimental-strip-types',
      '--input-type=module',
      '-e',
      `import { baseURL } from ${JSON.stringify(configModuleURL)}; process.stdout.write(baseURL);`,
    ],
    { env, encoding: 'utf8' },
  );
}

test('exported baseURL resolves production URL on Cloudflare Pages main builds', () => {
  const actual = loadExportedBaseURL({
    CF_PAGES: '1',
    CF_PAGES_BRANCH: 'main',
    CF_PAGES_URL: 'https://abc123.portfolio-eric.pages.dev',
  });
  assert.equal(actual, 'https://portfolio-eric.pages.dev');
});

test('resolveBaseURL uses trimmed NEXT_PUBLIC_SITE_URL without trailing slashes', () => {
  assert.equal(
    config.resolveBaseURL({
      NEXT_PUBLIC_SITE_URL: '  https://eric.example.com///  ',
      CF_PAGES: '1',
      CF_PAGES_BRANCH: 'main',
      CF_PAGES_URL: 'https://abc123.portfolio-eric.pages.dev',
    }),
    'https://eric.example.com',
  );
});

test('resolveBaseURL returns DEFAULT_PRODUCTION_SITE_URL on Cloudflare Pages main builds', () => {
  assert.equal(config.DEFAULT_PRODUCTION_SITE_URL, 'https://portfolio-eric.pages.dev');
  assert.equal(
    config.resolveBaseURL({
      CF_PAGES: '1',
      CF_PAGES_BRANCH: 'main',
      CF_PAGES_URL: 'https://abc123.portfolio-eric.pages.dev',
    }),
    'https://portfolio-eric.pages.dev',
  );
});

test('resolveBaseURL returns DEFAULT_PRODUCTION_SITE_URL when CF_PAGES_URL is empty', () => {
  assert.equal(
    config.resolveBaseURL({
      CF_PAGES: '1',
      CF_PAGES_BRANCH: 'fix-site-url',
      CF_PAGES_URL: '   ',
    }),
    'https://portfolio-eric.pages.dev',
  );
});

test('resolveBaseURL uses trimmed CF_PAGES_URL without trailing slashes on preview builds', () => {
  assert.equal(
    config.resolveBaseURL({
      CF_PAGES: '1',
      CF_PAGES_BRANCH: 'fix-site-url',
      CF_PAGES_URL: ' https://fix-site-url.portfolio-eric.pages.dev/ ',
    }),
    'https://fix-site-url.portfolio-eric.pages.dev',
  );
});

test('resolveBaseURL falls back to localhost for local development', () => {
  assert.equal(config.resolveBaseURL({}), 'http://localhost:3000');
  assert.equal(
    config.resolveBaseURL({ NEXT_PUBLIC_SITE_URL: '   ' }),
    'http://localhost:3000',
  );
});
