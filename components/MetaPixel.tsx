"use client";

import { useEffect } from "react";
import Script from "next/script";

// Conjunto de datos "Real Estate ES tu CASA" (Meta Business, portfolio Es tu casa)
const META_PIXEL_ID = "681366993987317";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export default function MetaPixel() {
  // Cualquier clic en un enlace de WhatsApp (wa.me) se envía a Meta como "Contact".
  // Se escucha a nivel de documento para cubrir todos los botones del sitio,
  // usen o no el componente WhatsAppLink.
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as Element | null;
      if (target?.closest?.('a[href*="wa.me/"]')) {
        window.fbq?.("track", "Contact");
      }
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  // Código base del píxel. El PageView de la primera carga se envía aquí;
  // en las navegaciones internas de Next.js el píxel lo envía solo
  // (detecta los cambios de history.pushState).
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${META_PIXEL_ID}');
        fbq('track', 'PageView');
      `}
    </Script>
  );
}
