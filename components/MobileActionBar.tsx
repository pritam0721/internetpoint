import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business } from "@/data/content";

export function MobileActionBar() {
  return (
    <div className="pb-safe pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 md:hidden">
      <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-2 gap-2 rounded-full border border-cyan/25 bg-surface/90 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-md">
        <Button asChild variant="gold" className="min-h-12">
          <a href={business.tel}>
            <Phone aria-hidden /> Call
          </a>
        </Button>
        <Button asChild className="min-h-12">
          <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
