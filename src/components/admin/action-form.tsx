"use client";

import { useActionState, type ReactNode } from "react";

export type AdminActionState = {
  error?: string;
  success?: string;
};

type AdminAction = (
  previousState: AdminActionState,
  formData: FormData,
) => Promise<AdminActionState>;

export function AdminActionForm({
  action,
  children,
  submitLabel = "Save changes",
  className,
  confirmBeforeSubmit = false,
}: {
  action: AdminAction;
  children: ReactNode;
  submitLabel?: string;
  className?: string;
  confirmBeforeSubmit?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form
      action={formAction}
      className={className}
      onSubmit={(event) => {
        if (confirmBeforeSubmit && !window.confirm("Delete this record? This cannot be undone.")) {
          event.preventDefault();
        }
      }}
    >
      {children}
      {state.error ? <p role="alert" className="admin-form-error">{state.error}</p> : null}
      {state.success ? <p role="status" className="admin-form-success">{state.success}</p> : null}
      <button className="admin-submit" type="submit" disabled={pending}>
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
