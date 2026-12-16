import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { db } from "@/lib/db";

const allowedEmails = (process.env.ADMIN_EMAILS ?? "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

async function promoteFirstOwner(userId: string) {
  await db.$transaction(async (transaction) => {
    await transaction.$queryRaw`SELECT pg_advisory_xact_lock(7319, 1)`;
    const owner = await transaction.user.findFirst({
      where: { role: "OWNER" },
      select: { id: true },
    });
    if (!owner) {
      await transaction.user.update({ where: { id: userId }, data: { role: "OWNER" } });
    }
  });
}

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
      const existingUser = await db.user.findUnique({
        where: { email },
        select: { id: true },
      });
      if (existingUser) await promoteFirstOwner(existingUser.id);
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
  events: {
    async createUser({ user }) {
      if (!user.id) throw new Error("Auth.js created an administrator without a user ID.");
      await promoteFirstOwner(user.id);
    },
  },
});
