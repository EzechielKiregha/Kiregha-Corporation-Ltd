"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export function MediaUploader() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/media", {
        method: "POST",
        body: new FormData(event.currentTarget),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Upload failed.");
      event.currentTarget.reset();
      setMessage("Image uploaded.");
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="admin-form-grid admin-media-upload">
      <label className="admin-field"><span>Image (JPEG, PNG, WebP or AVIF; max 5 MB)</span><input type="file" name="file" accept="image/jpeg,image/png,image/webp,image/avif" required /></label>
      <label className="admin-field"><span>Alternative text</span><input name="altText" maxLength={300} required /></label>
      {message ? <p role="status" className="admin-form-success">{message}</p> : null}
      <button className="admin-submit" type="submit" disabled={pending}>{pending ? "Uploading…" : "Upload to Vercel Blob"}</button>
    </form>
  );
}
