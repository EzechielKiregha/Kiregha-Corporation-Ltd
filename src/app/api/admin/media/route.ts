import { randomUUID } from "node:crypto";
import { put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { connection } from "next/server";

const allowedTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

export async function POST(request: NextRequest) {
  try {
    await connection();
    const user = await requireAdmin();
    const formData = await request.formData();
    const file = formData.get("file");
    const altText = String(formData.get("altText") ?? "").trim();

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Select an image to upload." }, { status: 400 });
    }
    if (!allowedTypes[file.type]) {
      return NextResponse.json({ error: "Only JPEG, PNG, WebP and AVIF images are allowed." }, { status: 415 });
    }
    if (file.size === 0 || file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "Image must be larger than 0 bytes and no larger than 5 MB." }, { status: 413 });
    }
    if (!altText || altText.length > 300) {
      return NextResponse.json({ error: "Alternative text is required and must be under 300 characters." }, { status: 400 });
    }
    
    const blobPath = `media/${randomUUID()}.${allowedTypes[file.type]}`;
    const blobToken =
    process.env.BLOB_READ_WRITE_TOKEN ??
    process.env.NEXT_PUBLIC_BLOB_READ_WRITE_TOKEN;
    const blobStoreId =
    process.env.BLOB_STORE_ID ?? process.env.NEXT_PUBLIC_BLOB_STORE_ID;
    
    if (!blobToken) {
      return NextResponse.json(
        { error: "Vercel Blob is not configured." },
        { status: 503 },
      );
    }
    const blob = await put(blobPath, file, {
      access: "public",
      token: blobToken,
      ...(blobStoreId ? { storeId: blobStoreId } : {}),
      addRandomSuffix: false,
      contentType: file.type,
    });
    const asset = await db.mediaAsset.create({
      data: {
        name: file.name.slice(0, 240),
        url: blob.url,
        altText,
        mimeType: file.type,
        size: file.size,
      },
    });
    await db.auditLog.create({
      data: { userId: user.id, action: "UPLOAD", entity: "MediaAsset", entityId: asset.id },
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Media upload failed", error);
    return NextResponse.json({ error: "The image could not be uploaded." }, { status: 500 });
  }
}