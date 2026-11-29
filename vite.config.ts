import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

// 画面下に出す版は public/version.json から取る（「1.2」の 2 段。変更の記録も同じファイル）。
// package.json の version は npm の決まりで 3 段にしか書けないので使わない
const { version } = JSON.parse(readFileSync(new URL('./public/version.json', import.meta.url), 'utf-8')) as { version: string };

export default defineConfig({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(version) },
  test: { globals: true },
});
