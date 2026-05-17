import { describe, expect, it } from "vitest";
import { validateUploadFile } from "@/lib/file-input";

describe("validateUploadFile", () => {
  it("accepts supported meeting text document formats", () => {
    expect(validateUploadFile({ name: "notes.md", size: 2048 }).ok).toBe(true);
    expect(validateUploadFile({ name: "transcript.pdf", size: 1024 }).ok).toBe(true);
    expect(validateUploadFile({ name: "minutes.docx", size: 1024 }).ok).toBe(true);
  });

  it("rejects unsupported formats and oversized files with user-facing messages", () => {
    expect(validateUploadFile({ name: "recording.mp3", size: 1024 })).toEqual({
      ok: false,
      error: "仅支持 txt、md、pdf、docx 文件"
    });
    expect(validateUploadFile({ name: "huge.pdf", size: 11 * 1024 * 1024 })).toEqual({
      ok: false,
      error: "文件不能超过 10MB"
    });
  });
});

