// The Runly POS build offered on /runly-pos. The file lives in the runly-erp GitHub release of the same tag (same bytes as
// runly-erp docs/RUNLY_POS_RC11_CANDIDATE.md, renamed without spaces). Change only this file when a new build is published.
const version = "0.11.0-rc.11";
const base = `https://github.com/Runly-MX/runly-erp/releases/download/pos-v${version}`;
const file = `Runly-POS_${version}_x64-setup.exe`;

export const POS_RELEASE = {
  version,
  instanceUrl: "https://app.runly.mx",
  windows: { file, url: `${base}/${file}`, bytes: 5204041, sha256: "d6a4379c72b50d1b10201ee7a4d70b090e269deee0ea5a3db034f251b13a9ddd" },
} as const;

export const formatMB = (bytes: number) => `${Math.round(bytes / 1048576)} MB`;
