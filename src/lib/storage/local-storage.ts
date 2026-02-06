import fs from "fs/promises";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import type { Attachment, IFileStorage } from "@/lib/types";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

export class LocalFileStorage implements IFileStorage {
  async save(requestId: string, file: File): Promise<Attachment> {
    const dir = path.join(UPLOAD_DIR, requestId);
    await fs.mkdir(dir, { recursive: true });

    const id = uuidv4();
    const ext = path.extname(file.name);
    const filename = `${id}${ext}`;
    const filePath = path.join(dir, filename);

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(filePath, buffer);

    return {
      id,
      filename,
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
      path: `/uploads/${requestId}/${filename}`,
    };
  }

  getUrl(attachment: Attachment): string {
    return attachment.path;
  }

  async delete(attachment: Attachment): Promise<void> {
    const filePath = path.join(process.cwd(), "public", attachment.path);
    await fs.unlink(filePath).catch(() => {});
  }
}
