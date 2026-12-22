import { CookieOptions } from "i18next-browser-languagedetector/cjs";

/**
 * Options for the cookies that the browser code sets. `secure` with `sameSite:
 * "none"` lets an embedded page send them.
 */
export const cookieOptions: CookieOptions = {
  path: "/",
  secure: true,
  sameSite: "none",
};
