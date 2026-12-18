export const GA_MEASUREMENT_ID = "G-356VVG1Q0X";

export type DownloadFileType = "png" | "jpg" | "webp";
export type DownloadToolName = "background_remover" | "image_editor" | "portrait_studio";

export type FileDownloadParams = {
  fileName: string;
  fileType: DownloadFileType;
  linkText?: string;
  toolName: DownloadToolName;
  downloadMethod: string;
};

const DEDUPE_WINDOW_MS = 400;
let lastSignature = "";
let lastTimestamp = 0;

export function inferDownloadFileType(fileName: string): DownloadFileType {
  const lower = fileName.trim().toLowerCase();
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "jpg";
  if (lower.endsWith(".webp")) return "webp";
  return "png";
}

function defaultLinkText(fileType: DownloadFileType): string {
  if (fileType === "jpg") return "Download JPG";
  if (fileType === "webp") return "Download WebP";
  return "Download PNG";
}

/**
 * Emits a GA4 `file_download` event via gtag.js. Under Google Consent Mode v2,
 * gtag sends full hits when consent is granted and cookieless pings when denied.
 */
export function trackFileDownload(params: FileDownloadParams): boolean {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return false;
  }

  const signature = `${params.toolName}|${params.downloadMethod}|${params.fileType}|${params.fileName}`;
  const now = Date.now();
  if (signature === lastSignature && now - lastTimestamp < DEDUPE_WINDOW_MS) {
    return false;
  }
  lastSignature = signature;
  lastTimestamp = now;

  window.gtag("event", "file_download", {
    file_name: params.fileName,
    file_extension: params.fileType,
    link_text: params.linkText ?? defaultLinkText(params.fileType),
    file_type: params.fileType,
    tool_name: params.toolName,
    download_method: params.downloadMethod,
  });
  return true;
}

export function resetDownloadTrackingForTests(): void {
  lastSignature = "";
  lastTimestamp = 0;
}
