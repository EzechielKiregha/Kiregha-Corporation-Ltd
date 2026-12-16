import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth, signIn } from "@/lib/auth";
import Image from "next/image";

export const instant = false;

export default async function AdminLoginPage() {
  await connection();
  const session = await auth();
  if (session?.user) redirect("/admin");

  return (
    <main className="admin-login-page">
      <div className="admin-login-mineral" aria-hidden="true"><span /><i /></div>
      <form
        action={async () => {
          "use server";
          await signIn("github", { redirectTo: "/admin" });
        }}
        className="admin-login-card"
      >
        <Image src="/kiregha-mark.svg" alt="Kiregha Corp" width={56} height={56} />
        <p className="admin-eyebrow">Kiregha Corp CMS</p>
        <h1>Administrator access</h1>
        <p>Sign in with GitHub. Access is restricted to the administrator allowlist.</p>
        <button className="admin-login-button" type="submit">Continue with GitHub</button>
      </form>
    </main>
  );
}
