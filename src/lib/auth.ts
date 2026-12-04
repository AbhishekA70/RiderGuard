export const DEMO_EMAIL = "demo@riderguard.app";
export const DEMO_PASS = "Rider@123";
export function isDemoCreds(email: string, pass: string) { return email.toLowerCase() === DEMO_EMAIL && pass === DEMO_PASS; }
export const indianPhone = (v: string) => /^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ""));
