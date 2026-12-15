import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { db } from "@/lib/db";

const allowedEmails = (process.env.ADMIN_EMAILS ?? "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  providers: [GitHub],
  session: { strategy: "database" },
  pages: { signIn: "/admin/login" },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;
      const email = user.email.toLowerCase();
      if (!allowedEmails.includes(email)) return false;
      if (!user.id) return false;

      const ownerExists = await db.user.count({ where: { role: "OWNER" } });
      if (ownerExists === 0) {
        await db.user.update({ where: { id: user.id }, data: { role: "OWNER" } });
      }
      return true;
    },
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        const storedUser = await db.user.findUnique({
          where: { id: user.id },
          select: { role: true },
        });
        if (storedUser) session.user.role = storedUser.role;
      }
      return session;
    },
  },
});
