const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const SUPPORTED_EXTENSIONS = ["txt", "md", "pdf", "docx"];

export type UploadFileMeta = {
  name: string;
  size: number;
};

export function validateUploadFile(file: UploadFileMeta) {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (!extension || !SUPPORTED_EXTENSIONS.includes(extension)) {
    return {
      ok: false as const,
      error: "仅支持 txt、md、pdf、docx 文件"
    };
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return {
      ok: false as const,
      error: "文件不能超过 10MB"
    };
  }

  return { ok: true as const, extension };
}

export async function extractTextFromUpload(file: File) {
  const validation = validateUploadFile({ name: file.name, size: file.size });
  if (!validation.ok) {
    throw new Error(validation.error);
  }

  if (validation.extension === "txt" || validation.extension === "md") {
    return file.text();
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  if (validation.extension === "pdf") {
    const { PDFParse } = await import("pdf-parse");
    const parser = new PDFParse({ data: buffer });
    const result = await parser.getText();
    await parser.destroy();
    return result.text;
  }

  const mammoth = await import("mammoth");
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
}
