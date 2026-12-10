export const SITE_CONFIG = {
  productName: "DED Studio",
  companyName: "Deducia, Inc.",
  founderName: "Kabir Hussain",
  founderTitle: "Founder & CEO, Deducia, Inc.",
  version: "1.0.0",
  projectExtension: ".deducia",
  siteUrl: "https://dedstudio.deducia.com",
  websiteRepoUrl: "https://github.com/kabirnile/ded-studio-frontend",
  appRepoUrl: "https://github.com/kabirnile/ded-studio",
  issuesUrl: "https://github.com/kabirnile/ded-studio/issues",
  exeDownloadUrl:
    "https://github.com/kabirnile/ded-studio/releases/download/v1.0.0/DED-Studio-Setup-1.0.0-x64.exe",
  sha256SumsUrl:
    "https://github.com/kabirnile/ded-studio/releases/download/v1.0.0/SHA256SUMS.txt",
  exeFileName: "DED-Studio-Setup-1.0.0-x64.exe",
  exeSizeLabel: "223 MB",
  exeSha256: "edc0a090f7fad297f43d4b4cfb6b6e40f966fee5e9f689e9a40a21197faa4ec5",
  msixSha256: "5e4ead7d2928b05268c7826a61993edb191cc7d0b77b954eb6ff3d5788c99d04",
  msStoreUrl: "https://apps.microsoft.com/detail/9P8V09H9G2SJ",
  msStoreProtocol: "ms-windows-store://pdp/?productid=9P8V09H9G2SJ",
  msStoreProductId: "9P8V09H9G2SJ",
  xUrl: "https://x.com/deducia_kabir",
  xHandle: "@deducia_kabir",
  supportEmail: "kabirnile@gmail.com",
  mailtoUrl: "mailto:kabirnile@gmail.com",
  upiPhone: "+91 9259471728",
  upiId: process.env.NEXT_PUBLIC_UPI_ID || "9259471728@ybl",
  defaultDonationInr: 50,
  donationAmounts: [50, 100, 250, 500] as const,
  license: "GNU AGPL-3.0",
  effectiveDate: "December 10, 2026",
} as const;

export function buildUpiUri(amountInr: number): string {
  const safeAmount = Math.max(1, Math.round(Number.isFinite(amountInr) ? amountInr : 50));
  const params = new URLSearchParams({
    pa: SITE_CONFIG.upiId,
    pn: SITE_CONFIG.founderName,
    am: String(safeAmount),
    cu: "INR",
    tn: "Support DED Studio",
  });
  return `upi://pay?${params.toString()}`;
}
