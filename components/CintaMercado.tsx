/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { sanityClient } from "@/lib/sanity";

const WHATSAPP = "50379889533";

const QUERY = `{
  "props": *[_type == "propiedad" && !(estado in ["vendida", "pausada"])]
    | order(_createdAt desc)[0...8]{
      codigo, titulo, precio, operacion, pais, _createdAt
    },
  "avisos": *[_type == "avisoCinta" && activo == true]
    | order(_createdAt desc)[0...6]{
      tipo, texto, boton, mensajeWhatsapp, _createdAt,
      "codigo": propiedad->codigo
    }
}`;

type Item = {
  fecha: string;
  etiqueta: string;
  clase: string;
  texto: string;
  precio?: string;
  boton: string;
  href: string;
  externo: boolean;
};

function formatFecha(iso: string) {
  const d = new Date(iso);
  const dia = d
    .toLocaleDateString("es-SV", {
      day: "2-digit",
      month: "short",
      timeZone: "America/El_Salvador",
    })
    .replace(".", "")
    .toUpperCase();
  const hora = d.toLocaleTimeString("es-SV", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/El_Salvador",
  });
  return `${dia} · ${hora}`;
}

export default function CintaMercado() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    sanityClient
      .fetch(QUERY)
      .then((data: any) => {
        const props = (data?.props || []).map((p: any) => ({
          fecha: p._createdAt,
          etiqueta: "NUEVA",
          clase: "bg-torogoz-bright text-brand-blue-deep",
          texto: `${p.pais === "GT" ? "🇬🇹 " : p.pais === "BZ" ? "🇧🇿 " : ""}${p.titulo}`,
          precio: p.precio
            ? `$${Number(p.precio).toLocaleString("en-US")}${
                p.operacion === "alquiler" ? "/mes" : ""
              }`
            : undefined,
          boton: "Visítala →",
          href: `/propiedades/${p.codigo}`,
          externo: false,
        }));

        const avisos = (data?.avisos || []).map((a: any) => {
          const mensaje = encodeURIComponent(
            a.mensajeWhatsapp || `Hola, vi en su página: "${a.texto}"`
          );
          return {
            fecha: a._createdAt,
            etiqueta: a.tipo === "aviso" ? "AVISO" : "BUSCAMOS",
            clase: "bg-sun text-brand-blue-deep",
            texto: a.texto,
            boton: `${a.boton || "Contáctanos"} →`,
            href: a.codigo
              ? `/propiedades/${a.codigo}`
              : `https://wa.me/${WHATSAPP}?text=${mensaje}`,
            externo: !a.codigo,
          };
        });

        const todos = [...props, ...avisos].sort(
          (x, y) => new Date(y.fecha).getTime() - new Date(x.fecha).getTime()
        );

        setItems(todos);
      })
      .catch(() => setItems([]));
  }, []);

  if (items.length === 0) return null;

  // Se duplica la lista para que la animación sea continua
  const lista = [...items, ...items];
  const duracion = Math.max(30, items.length * 7);

  return (
    <div className="cinta-mercado bg-brand-blue-deep rounded-2xl overflow-hidden flex items-stretch mb-10">
      <div className="bg-sun text-brand-blue-deep px-4 flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="hidden sm:inline">MERCADO EN VIVO</span>
        <span className="sm:hidden">EN VIVO</span>
      </div>

            <div className="cinta-ventana overflow-hidden flex-1 py-3.5">
        <div
          className="cinta-fila flex w-max"
          style={{ animationDuration: `${duracion}s` }}
        >
          {lista.map((it, i) => {
            const contenido = (
              <>
                <span className="font-mono text-[12px] text-cream/60">
                  {formatFecha(it.fecha)}
                </span>
                <span
                  className={`${it.clase} text-[10px] font-semibold tracking-[0.08em] px-2 py-0.5 rounded-full`}
                >
                  {it.etiqueta}
                </span>
                <span>{it.texto}</span>
                {it.precio ? (
                  <span className="text-torogoz-bright font-medium">
                    {it.precio}
                  </span>
                ) : null}
                <span className="text-sun text-[12px]">{it.boton}</span>
              </>
            );

            const clases =
              "flex items-center gap-2.5 px-6 border-r border-cream/15 text-cream text-[13px] whitespace-nowrap hover:text-sun transition-colors";

            return it.externo ? (
              <a
                key={i}
                href={it.href}
                target="_blank"
                rel="noopener noreferrer"
                className={clases}
                aria-hidden={i >= items.length ? true : undefined}
                tabIndex={i >= items.length ? -1 : undefined}
              >
                {contenido}
              </a>
            ) : (
              <Link
                key={i}
                href={it.href}
                className={clases}
                aria-hidden={i >= items.length ? true : undefined}
                tabIndex={i >= items.length ? -1 : undefined}
              >
                {contenido}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
