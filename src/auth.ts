import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";

import { signInSchema } from "@/features/auth/schemas/auth.schema";
import { prisma } from "@/lib/prisma";

import authConfig from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers: [
    ...authConfig.providers,
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(raw) {
        const parsed = signInSchema.safeParse(raw);
        if (!parsed.success) return null;

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email },
        });
        if (!user?.passwordHash) return null; // Google-only account

        const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
        return valid ? user : null;
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    jwt({ token, user }) {
      if (user) token.role = user.role; // only set on sign-in
      return token;
    },
    session({ session, token }) {
      session.user.id = token.sub as string;
      session.user.role = (token.role as "USER" | "ADMIN" | undefined) ?? "USER";
      return session;
    },
  },
});