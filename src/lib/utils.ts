export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function formatPhoneDisplay(phone: string) {
  return phone.replace(/^\+48/, "+48 ").replace(/(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
}

export function buildMailto(email: string, subject: string, body: string) {
  const params = new URLSearchParams({
    subject,
    body,
  });
  return `mailto:${email}?${params.toString()}`;
}
