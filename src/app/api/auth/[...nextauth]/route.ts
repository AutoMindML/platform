import NextAuth from "next-auth/next";

import { authOptions } from "@/server/auth/auth";

/** NextAuth endpoint for `GET` and `POST`. */
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
