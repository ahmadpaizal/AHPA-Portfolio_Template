export type ContactChannelId =
  | "whatsapp"
  | "email"
  | "linkedin"
  | "github"
  | "instagram";

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  actionLabel: string;
  /**
   * Populate with your real value when ready:
   * - email: "you@domain.com"
   * - whatsapp: international digits without "+" (e.g. "6281234567890")
   * - linkedin / github / instagram: full profile URL ("https://...")
   */
  value: string;
  displayValue?: string;
}

export const contactConfig: {
  headline: string;
  supportingText: string;
  channels: ContactChannel[];
} = {
  headline: "Have an Idea? Let's Build Something Meaningful.",
  supportingText:
    "Let's connect and explore how technology can turn ideas into practical digital solutions.",
  channels: [
    {
      id: "email",
      label: "Email",
      actionLabel: "Send Email",
      value: "",
      displayValue: "",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      actionLabel: "Open WhatsApp",
      value: "",
      displayValue: "",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      actionLabel: "View Profile",
      value: "",
      displayValue: "",
    },
    {
      id: "github",
      label: "GitHub",
      actionLabel: "View Repositories",
      value: "",
      displayValue: "",
    },
    {
      id: "instagram",
      label: "Instagram",
      actionLabel: "View Profile",
      value: "",
      displayValue: "",
    },
  ],
};

export function getChannelHref(channel: ContactChannel): string | null {
  const trimmed = channel.value.trim();
  if (!trimmed) return null;
  if (channel.id === "email") return `mailto:${trimmed}`;
  if (channel.id === "whatsapp") {
    const digits = trimmed.replace(/\D/g, "");
    return digits ? `https://wa.me/${digits}` : null;
  }
  return trimmed;
}

export function isChannelConfigured(channel: ContactChannel): boolean {
  return Boolean(getChannelHref(channel));
}
