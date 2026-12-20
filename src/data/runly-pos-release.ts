// Runly POS Preview channel: the one published candidate. Assets live in the runly-erp GitHub prerelease
// (same bytes certified in runly-erp docs/RUNLY_POS_RC6_CERTIFICATION.md, renamed without spaces).
// Change this file, and only this file, when a new candidate is published.
const tag = "pos-v0.11.0-rc.6";
const base = `https://github.com/Runly-MX/runly-erp/releases/download/${tag}`;

export const POS_RELEASE = {
  version: "0.11.0-rc.6",
  channel: "Preview",
  publishedOn: "2026-12-19",
  commit: "09ad6b1e9",
  releaseUrl: `https://github.com/Runly-MX/runly-erp/releases/tag/${tag}`,
  checksumsUrl: `${base}/SHA256SUMS.txt`,
  instanceUrl: "https://app.runly.mx",
  downloads: [
    {
      id: "windows",
      platform: "Windows 10/11 (x64)",
      file: "Runly-POS_0.11.0-rc.6_x64-setup.exe",
      bytes: 5120755,
      sha256: "120426657062627e808dcabe9bf77902e14258efd0bd62ae76e865dc7021d9e0",
      note: "Instalador de producto. Sin firma Authenticode: Windows SmartScreen mostrará una advertencia.",
      qaOnly: false,
    },
    {
      id: "android-arm64",
      platform: "Android 7.0+ (teléfonos y tabletas ARM64)",
      file: "Runly-POS_0.11.0-rc.6_arm64-QA-debug.apk",
      bytes: 46637429,
      sha256: "a9540b544a5a2cef6a97c49ce2c84453f8a824d6dee970192e05e9d76fb0a829",
      note: "Compilación de depuración con ajustes de laboratorio. Solo para pruebas, no es la app comercial.",
      qaOnly: true,
    },
    {
      id: "android-x86_64",
      platform: "Emulador Android (x86_64)",
      file: "Runly-POS_0.11.0-rc.6_x86_64-QA-debug.apk",
      bytes: 47763162,
      sha256: "0dd9266dc65f961a2841cb60aa23ec02f2e9867337ceb58e2403ef94a8e43744",
      note: "Solo para pruebas en el emulador de Android Studio.",
      qaOnly: true,
    },
  ].map((d) => ({ ...d, url: `${base}/${d.file}` })),
} as const;

export const formatMB = (bytes: number) => `${(bytes / 1048576).toFixed(1)} MB`;
