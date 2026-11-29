/// <reference types="vite/client" />

declare const __APP_VERSION__: string;

// public/version-history.js（index.html で読み込む）。版を押すと変更の記録を開く
interface Window {
  VersionHistory?: { attach(el: Element, url: string): void };
}
