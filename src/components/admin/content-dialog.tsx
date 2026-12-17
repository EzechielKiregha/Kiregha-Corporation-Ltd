"use client";

import { useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function ContentDialog({
  title,
  description,
  triggerLabel,
  triggerClassName,
  children,
}: {
  title: string;
  description?: string;
  triggerLabel: string;
  triggerClassName?: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button className={`admin-dialog-trigger ${triggerClassName ?? ""}`} type="button" onClick={() => dialogRef.current?.showModal()}>
        {triggerLabel}
      </button>
      <dialog
        className="admin-dialog"
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="admin-dialog-heading">
          <div>
            <p className="admin-eyebrow">Kiregha Corp CMS</p>
            <h2 id={titleId}>{title}</h2>
            {description ? <p>{description}</p> : null}
          </div>
          <button className="admin-dialog-close" type="button" aria-label="Close dialog" onClick={() => dialogRef.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="admin-dialog-content">{children}</div>
      </dialog>
    </>
  );
}
