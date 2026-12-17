"use client";

import { useEffect, useState } from "react";
import { Check, ClipboardCopy } from "lucide-react";

export function CopyMediaUrl({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copyUrl() {
    setCopied(false);
    setError(false);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setError(true);
    }
  }

  return (
    <div className="admin-copy-media">
      <button className="admin-dialog-trigger" type="button" onClick={copyUrl}>
        {copied ? <Check size={14} aria-hidden="true" /> : <ClipboardCopy size={14} aria-hidden="true" />}
        {copied ? "Copied" : "Copy URL"}
      </button>
      <span className="admin-copy-media-status" aria-live="polite">
        {error ? "Could not copy. Check clipboard permissions." : ""}
      </span>
    </div>
  );
}
