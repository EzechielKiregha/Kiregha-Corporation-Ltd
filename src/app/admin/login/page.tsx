import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth, signIn } from "@/lib/auth";

export const instant = false;

export default async function AdminLoginPage() {
  await connection();
  const session = await auth();
  if (session?.user) redirect("/admin");

  return (
    <main style={{ minHeight: "calc(100vh - 82px)", display: "grid", placeItems: "center", background: "#eef1f5", color: "#172033" }}>
      <form
        action={async () => {
          "use server";
          await signIn("github", { redirectTo: "/admin" });
        }}
        style={{ width: "min(420px, calc(100% - 32px)", background: "white", border: "1px solid #dde3ea", borderRadius: 12, padding: 32 }}
      >
        <div style={{ fontWeight: 800, color: "#365cc5", letterSpacing: ".12em", fontSize: 12 }}>KIREGHA CORP</div>
        <h1 style={{ margin: "14px 0 8px" }}>Administrator access</h1>
        <p style={{ color: "#667085", lineHeight: 1.6 }}>Sign in with GitHub. Access is restricted to the administrator allowlist.</p>
        <button className="button" type="submit" style={{ width: "100%", marginTop: 18, background: "#172033", color: "white", border: 0 }}>Continue with GitHub</button>
      </form>
    </main>
  );
}
