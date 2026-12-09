import axios from "axios";

import { api, isAbortError } from "./api";
import type { HealthResponse, PublicConfig, RemovalResult } from "../types/api";

type UploadOptions = {
  signal?: AbortSignal;
  onUploadProgress?: (loaded: number, total?: number) => void;
};

const RETRY_DELAY_MS = 800;

function isTransientUploadFailure(error: unknown): boolean {
  if (isAbortError(error) || !axios.isAxiosError(error)) return false;
  if (error.code === "ECONNABORTED") return false;
  if (!error.response) return true;
  return error.response.status === 502 || error.response.status === 503;
}

function waitWithSignal(ms: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) return Promise.reject(new axios.CanceledError("Aborted"));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new axios.CanceledError("Aborted"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

export async function fetchPublicConfig(): Promise<PublicConfig> {
  const response = await api.get<PublicConfig>("/api/v1/config");
  return response.data;
}

export async function fetchHealth(): Promise<HealthResponse> {
  const response = await api.get<HealthResponse>("/api/v1/health");
  return response.data;
}

/** One request: the response body is the transparent PNG. Retries once on transient network/502/503 drops. */
export async function removeBackground(file: File, options: UploadOptions = {}): Promise<RemovalResult> {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const body = new FormData();
    body.append("image", file, file.name);
    try {
      const response = await api.post<Blob>("/api/v1/images/remove-background", body, {
        responseType: "blob",
        signal: options.signal,
        timeout: 180_000,
        onUploadProgress: (event) => options.onUploadProgress?.(event.loaded, event.total),
      });
      if (response.data.type && !response.data.type.startsWith("image/")) {
        throw new Error("The server did not return an image.");
      }
      return {
        blob: response.data,
        width: Number(response.headers["x-image-width"]) || 0,
        height: Number(response.headers["x-image-height"]) || 0,
      };
    } catch (error) {
      if (attempt === 1 || !isTransientUploadFailure(error)) {
        throw error;
      }
      await waitWithSignal(RETRY_DELAY_MS, options.signal);
    }
  }
  throw new Error("Could not reach the server. Check your connection and try again.");
}
