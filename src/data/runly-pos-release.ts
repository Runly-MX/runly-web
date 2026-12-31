// The Runly POS build offered on /runly-pos. The file lives in the runly-erp GitHub release of the same tag (same bytes as
// runly-erp docs/RUNLY_POS_RC14_CANDIDATE.md, renamed without spaces). Change only this file when a new build is published.
const version = "0.11.0-rc.14";
// The Android build has its own version: it is a test build and moves at its own pace (runly-erp docs/RUNLY_POS_RC17_CANDIDATE.md).
const androidVersion = "0.11.0-rc.17";
const androidFile = `Runly-POS_${androidVersion}_arm64-pruebas.apk`;
const base = `https://github.com/Runly-MX/runly-erp/releases/download/pos-v${version}`;
const file = `Runly-POS_${version}_x64-setup.exe`;

export const POS_RELEASE = {
  version,
  instanceUrl: "https://app.runly.mx",
  windows: { file, url: `${base}/${file}`, bytes: 5270237, sha256: "32f02c0237620fe3cb7730cad703d1d562cf5a60cf4a84b43c6ad5d4b5b34a22" },
  android: { version: androidVersion, file: androidFile, url: `https://github.com/Runly-MX/runly-erp/releases/download/pos-v${androidVersion}/${androidFile}`, bytes: 47103025, sha256: "292af9ac78298e1e52fd440a929ef3913572f12fed7fb791050c6e42f5ca7c77" },
} as const;

export const formatMB = (bytes: number) => `${Math.round(bytes / 1048576)} MB`;
