// The Runly POS build offered on /runly-pos. The file lives in the runly-erp GitHub release of the same tag (same bytes as
// runly-erp docs/RUNLY_POS_RC13_CANDIDATE.md, renamed without spaces). Change only this file when a new build is published.
const version = "0.11.0-rc.13";
const base = `https://github.com/Runly-MX/runly-erp/releases/download/pos-v${version}`;
const file = `Runly-POS_${version}_x64-setup.exe`;

export const POS_RELEASE = {
  version,
  instanceUrl: "https://app.runly.mx",
  windows: { file, url: `${base}/${file}`, bytes: 5263365, sha256: "68007f79ddd0d65dd2cb571ddbabdb6b679cb7957f3fefb1efdef79c8b4720eb" },
} as const;

export const formatMB = (bytes: number) => `${Math.round(bytes / 1048576)} MB`;
