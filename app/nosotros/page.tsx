import type { Metadata } from "next";
import NosotrosClient from "./NosotrosClient";
import { DATOS } from "./datos";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description:
    "ES Tu Casa Inmobiliaria: inmobiliaria en El Salvador con casas, apartamentos, terrenos y locales en venta y alquiler. Asesoría para familias, inversionistas y salvadoreños en el exterior.",
  alternates: { canonical: "/nosotros" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "ES Tu Casa Inmobiliaria",
  url: "https://estucasasv.com",
  logo: "https://estucasasv.com/logo.png",
  image: "https://estucasasv.com/logo.png",
  description:
    "Inmobiliaria en El Salvador. Casas, apartamentos, terrenos y locales comerciales en venta y alquiler para familias, inversionistas y salvadoreños en el exterior.",
  foundingDate: DATOS.fundacion,
  telephone: "+50379889533",
  address: {
    "@type": "PostalAddress",
    streetAddress: DATOS.oficina.linea1,
    addressLocality: "San Salvador",
    addressCountry: "SV",
  },
  areaServed: [
    { "@type": "Country", name: "El Salvador" },
    { "@type": "Country", name: "Guatemala" },
    { "@type": "Country", name: "Belice" },
  ],
  employee: [
    { "@type": "Person", name: "Mario Rivas", telephone: "+50379889533" },
    { "@type": "Person", name: "Carlos Díaz", telephone: "+50373963858" },
  ],
  sameAs: ["https://www.instagram.com/estucasa_elsalvador"],
};

export default function NosotrosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NosotrosClient />
    </>
  );
}