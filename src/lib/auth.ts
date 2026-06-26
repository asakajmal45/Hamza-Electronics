export const ADMIN_EMAILS = [
  "admin@hamzaelectronics.com",
  "hamzaelectronics.madurai@gmail.com",
] as const;

/** @deprecated Use ADMIN_EMAILS instead */
export const ADMIN_EMAIL = ADMIN_EMAILS[1];

export function isAdminEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  const normalized = email.toLowerCase();
  return ADMIN_EMAILS.some((adminEmail) => adminEmail.toLowerCase() === normalized);
}

export function getPostLoginRedirect(email: string | undefined | null): string {
  return isAdminEmail(email) ? "/admin" : "/";
}
