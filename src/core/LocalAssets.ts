// Normal builds keep ordinary relative URLs. The extracted, double-clickable
// player supplies the very same files as Blob URLs (file: cannot fetch GLBs).
declare global {
  interface Window { __PACK_DISK_ASSETS__?: ReadonlyMap<string,string> }
}
export function localAsset(url: string): string {
  return window.__PACK_DISK_ASSETS__?.get(url.replace(/^\.\//, '')) ?? url;
}
