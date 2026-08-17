// Short, human-friendly share codes. No ambiguous characters.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export function newRefCode(len = 7): string {
  let out = "";
  for (let i = 0; i < len; i++) {
    out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return out;
}

export function shareUrl(code: string): string {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return `${base}/?ref=${code}`;
}
