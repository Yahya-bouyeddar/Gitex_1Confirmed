import { FastCaptureLanding } from "@/components/booth/FastCaptureLanding";
import { PageTransition } from "@/components/layout/PageTransition";
import { getWhatsAppBoothLink } from "@/lib/whatsapp";

export default function HomePage() {
  const whatsAppHref = getWhatsAppBoothLink();

  return (
    <PageTransition>
      <FastCaptureLanding whatsAppHref={whatsAppHref} />
    </PageTransition>
  );
}
