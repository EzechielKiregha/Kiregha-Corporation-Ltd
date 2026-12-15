import "server-only";
import { auth } from "@/lib/auth";

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.id || !["OWNER", "EDITOR"].includes(session.user.role)) {
    throw new Error("You must be signed in as an administrator.");
  }
  return session.user;
}

export async function requireOwner() {
  const user = await requireAdmin();
  if (user.role !== "OWNER") {
    throw new Error("Only an owner can perform this action.");
  }
  return user;
}
