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
      className="fixed bottom-24 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white ring-6 ring-[#25D366]/15 shadow-[0_0_24px_rgba(37,211,102,0.55)] transition-all duration-300 hover:scale-105 hover:ring-[#25D366]/30 lg:bottom-5 lg:right-5 lg:h-14 lg:w-14 lg:ring-8"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
