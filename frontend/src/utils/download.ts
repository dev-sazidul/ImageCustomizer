import {
  inferDownloadFileType,
  trackFileDownload,
  type DownloadFileType,
  type DownloadToolName,
} from "../seo/ga";

export type DownloadTrackingMeta = {
  fileType?: DownloadFileType;
  linkText?: string;
  toolName: DownloadToolName;
  downloadMethod: string;
};

export function downloadBlob(blob: Blob, filename: string, tracking?: DownloadTrackingMeta): void {
  // Fire GA4 file_download before triggering the synthetic blob download so the event is never lost.
  if (tracking) {
    trackFileDownload({
      fileName: filename,
      fileType: tracking.fileType ?? inferDownloadFileType(filename),
      linkText: tracking.linkText,
      toolName: tracking.toolName,
      downloadMethod: tracking.downloadMethod,
    });
  }

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  // Prevent synthetic click from bubbling to document-level GTM/GA auto-listeners while preserving native download.
  anchor.addEventListener("click", (event) => event.stopPropagation(), { once: true });
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Revoking in the same tick can cancel the download in some browsers.
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/** Flatten a transparent PNG onto a solid colour and encode it as JPEG. */
export async function flattenToJpeg(png: Blob, background: string, quality = 0.92): Promise<Blob> {
  const url = URL.createObjectURL(png);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("The cutout could not be opened."));
      element.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser cannot create a JPG.");
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0);
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("The JPG could not be created."))),
        "image/jpeg",
        quality,
      );
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}
