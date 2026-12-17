"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export function MediaUploader() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function previewSelectedImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
    setMessage("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/media", {
        method: "POST",
        body: new FormData(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Upload failed.");
      form.reset();
      setPreviewUrl(null);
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
      <label className="admin-field"><span>Image (JPEG, PNG, WebP or AVIF; max 5 MB)</span><input type="file" name="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={previewSelectedImage} required /></label>
      {previewUrl ? (
        <div className="admin-upload-preview">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={previewUrl} alt="Selected image preview" />
          <span>Selected image preview</span>
        </div>
      ) : null}
      <label className="admin-field"><span>Alternative text</span><input name="altText" maxLength={300} required /></label>
      {message ? <p role={message === "Image uploaded." ? "status" : "alert"} className={message === "Image uploaded." ? "admin-form-success" : "admin-form-error"}>{message}</p> : null}
      <button className="admin-submit" type="submit" disabled={pending}>{pending ? "Uploading…" : "Upload to Vercel Blob"}</button>
    </form>
  );
}
