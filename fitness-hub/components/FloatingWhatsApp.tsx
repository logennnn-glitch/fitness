import { WA_GENERAL } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./ui/icons";

export function FloatingWhatsApp() {
  return (
    <a
      href={WA_GENERAL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Fitness Hub on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 animate-pulseRing items-center justify-center rounded-full bg-wa text-obsidian shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
