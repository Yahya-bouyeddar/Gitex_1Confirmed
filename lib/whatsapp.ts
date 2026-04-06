const DEFAULT_BOOTH_MESSAGE =
  "Hello, I visited your GITEX booth and I'm interested in your solution.";

export function getWhatsAppNumberE164(): string | null {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_E164?.trim();
  if (!raw) return null;
  return raw.replace(/\D/g, "");
}

export function getWhatsAppBoothLink(): string | null {
  const digits = getWhatsAppNumberE164();
  if (!digits) return null;
  const text = encodeURIComponent(DEFAULT_BOOTH_MESSAGE);
  return `https://wa.me/${digits}?text=${text}`;
}
