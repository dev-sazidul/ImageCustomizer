import axios from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";

import { api, getErrorMessage } from "./api";
import { removeBackground } from "./imageService";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("getErrorMessage", () => {
  it("uses the API error message", () => {
    const error = new axios.AxiosError("bad");
    error.response = {
      data: { error: { code: "ai_unavailable", message: "The model is not installed.", details: {} } },
      status: 503,
      statusText: "Service Unavailable",
      headers: {},
      config: { headers: new axios.AxiosHeaders() },
    };
    expect(getErrorMessage(error)).toBe("The model is not installed.");
  });

  it("explains a missing server, temporary unavailability, and timeouts clearly", () => {
    expect(getErrorMessage(new axios.AxiosError("network"))).toMatch(/Could not reach the server/);

    const timeout = new axios.AxiosError("timeout", "ECONNABORTED");
    expect(getErrorMessage(timeout)).toMatch(/timed out/i);

    const unavailable = new axios.AxiosError("bad gateway");
    unavailable.response = {
      data: "<html>502</html>",
      status: 502,
      statusText: "Bad Gateway",
      headers: {},
      config: { headers: new axios.AxiosHeaders() },
    };
    expect(getErrorMessage(unavailable)).toMatch(/temporarily unavailable/i);
  });
});

describe("removeBackground retry/fallback", () => {
  it("retries once on a transient network failure and succeeds", async () => {
    const png = new Blob(["png"], { type: "image/png" });
    const postSpy = vi
      .spyOn(api, "post")
      .mockRejectedValueOnce(new axios.AxiosError("network", "ERR_NETWORK"))
      .mockResolvedValueOnce({
        data: png,
        headers: { "x-image-width": "120", "x-image-height": "80" },
      });

    const file = new File([new Uint8Array([1, 2, 3])], "photo.png", { type: "image/png" });
    const result = await removeBackground(file);

    expect(postSpy).toHaveBeenCalledTimes(2);
    expect(result).toEqual({ blob: png, width: 120, height: 80 });
  });

  it("does not retry client validation errors or timeouts", async () => {
    const tooLarge = new axios.AxiosError("too large");
    tooLarge.response = {
      data: {},
      status: 413,
      statusText: "Payload Too Large",
      headers: {},
      config: { headers: new axios.AxiosHeaders() },
    };
    const postSpy = vi.spyOn(api, "post").mockRejectedValueOnce(tooLarge);
    const file = new File([new Uint8Array([1, 2, 3])], "photo.png", { type: "image/png" });

    await expect(removeBackground(file)).rejects.toBe(tooLarge);
    expect(postSpy).toHaveBeenCalledTimes(1);
  });
});
