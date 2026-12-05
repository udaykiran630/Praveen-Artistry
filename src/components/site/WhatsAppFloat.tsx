import { whatsappLink } from "@/lib/brand";
import { WhatsAppIcon } from "./InstagramIcon";
import { useSettings } from "./useSettings";

export function WhatsAppFloat() {
  const s = useSettings();
  return (
    <a
      href={whatsappLink(s.whatsapp, "Hello Praveen Artistry, I'd like to know more about your beauty classes.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white ring-8 ring-[#25D366]/15 shadow-[0_0_28px_rgba(37,211,102,0.55)] transition-all duration-300 hover:scale-105 hover:ring-[#25D366]/30"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
