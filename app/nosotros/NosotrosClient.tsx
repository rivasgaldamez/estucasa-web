"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Calendar,
  Globe,
  Home,
  ShieldCheck,
  Users,
  Eye,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppLink from "@/components/WhatsAppLink";
import { DATOS } from "./datos";

const valores = [
  {
    icon: Eye,
    titulo: "Transparencia",
    texto: "Precios, documentos y procesos claros desde el primer día.",
  },
  {
    icon: Users,
    titulo: "Acompañamiento",
    texto: "No te dejamos solo en ningún paso: visita, negociación, notario y firma.",
  },
  {
    icon: ShieldCheck,
    titulo: "Confianza",
    texto: "Revisamos cada inmueble antes de publicarlo.",
  },
  {
    icon: MessageCircle,
    titulo: "Cercanía",
    texto: "Respondemos el mismo día, estés donde estés.",
  },
];

const servicios = [
  {
    titulo: "Compra",
    texto: "Casas, apartamentos y terrenos en todo el país, con visitas acompañadas.",
    link: "/propiedades",
    linkText: "Ver propiedades",
  },
  {
    titulo: "Alquiler",
    texto: "Inmuebles en renta para vivir, trabajar o invertir.",
    link: "/propiedades",
    linkText: "Ver alquileres",
  },
  {
    titulo: "Compra desde el exterior",
    texto: "Video-recorridos, firma por poder y proceso supervisado sin que tengas que viajar.",
    link: "/hermano-lejano",
    linkText: "Hermano Lejano",
  },
  {
    titulo: "Venta de tu propiedad",
    texto: "Fotografía, video-drone y difusión a compradores aquí y en el exterior.",
    link: "/vender",
    linkText: "Quiero vender",
  },
];

export default function NosotrosClient() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("revealed");
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const anos = new Date().getFullYear() - Number(DATOS.fundacion);

  return (
    <div className="bg-cream text-ink min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="pt-36 px-6 md:px-12 pb-16">
        <div className="max-w-[1200px] mx-auto">
          <div className="eyebrow text-sun mb-5 animate-fade-up">Sobre nosotros</div>

          <h1 className="display text-5xl md:text-7xl mb-8 animate-fade-up">
            Inmobiliaria en El Salvador,{" "}
            <span className="italic-display text-brand-blue">
              desde {DATOS.fundacion}.
            </span>
          </h1>

          <p className="text-lg leading-relaxed text-ink-soft max-w-[720px] font-light animate-fade-up">
            ES Tu Casa Inmobiliaria promueve casas, apartamentos, terrenos y
            locales comerciales en <strong className="font-medium text-ink">venta y alquiler</strong>.
            Asesoramos a familias que buscan su hogar, a{" "}
            <strong className="font-medium text-ink">inversionistas</strong> y a
            salvadoreños que compran desde el exterior, desde la primera visita
            hasta la firma.
          </p>
        </div>
      </section>

      {/* DATOS CLAVE */}
      <section className="px-6 md:px-12 pb-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-cream-warm rounded-2xl p-6 border border-black/5">
            <Calendar size={20} className="text-brand-blue mb-3" />
            <div className="display text-3xl">{DATOS.fundacion}</div>
            <div className="text-xs text-ink-soft mt-1">
              Año de fundación{anos > 0 ? ` · ${anos} años de experiencia` : ""}
            </div>
          </div>

          <div className="bg-cream-warm rounded-2xl p-6 border border-black/5">
            <MapPin size={20} className="text-brand-blue mb-3" />
            <div className="text-sm font-medium leading-snug">{DATOS.oficina.linea1}</div>
            <div className="text-xs text-ink-soft mt-1">{DATOS.oficina.ciudad}</div>
          </div>

          <div className="bg-cream-warm rounded-2xl p-6 border border-black/5">
            <Home size={20} className="text-brand-blue mb-3" />
            <div className="text-sm font-medium leading-snug">Venta y alquiler</div>
            <div className="text-xs text-ink-soft mt-1">
              Casas, apartamentos, terrenos y locales
            </div>
          </div>

          <div className="bg-cream-warm rounded-2xl p-6 border border-black/5">
            <Globe size={20} className="text-brand-blue mb-3" />
            <div className="text-sm font-medium leading-snug">
              {DATOS.zonas.join(" · ")}
            </div>
            <div className="text-xs text-ink-soft mt-1">
              Clientes en El Salvador y en el exterior
            </div>
          </div>
        </div>

        {DATOS.cifras.length > 0 ? (
          <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {DATOS.cifras.map((c, i) => (
              <div key={i} className="bg-brand-blue text-cream rounded-2xl p-6">
                <div className="display text-4xl text-sun">{c.valor}</div>
                <div className="text-xs opacity-85 mt-1">{c.label}</div>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      {/* MISIÓN Y VISIÓN */}
      <section className="reveal px-6 md:px-12 pb-24">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-6">
          <div className="bg-brand-blue text-cream rounded-3xl p-10 md:p-12">
            <h2 className="eyebrow text-sun mb-4">Misión</h2>
            <p className="display text-2xl md:text-3xl leading-snug">
              Acompañar a familias, inversionistas y salvadoreños en el exterior
              a comprar, vender o alquilar inmuebles en El Salvador con
              información clara, asesoría honesta y un proceso seguro, desde la
              primera visita hasta la firma.
            </p>
          </div>

          <div className="bg-cream-warm rounded-3xl p-10 md:p-12 border border-black/10">
            <h2 className="eyebrow text-sun mb-4">Visión</h2>
            <p className="display text-2xl md:text-3xl leading-snug">
              Ser la inmobiliaria de confianza de los salvadoreños, aquí y en
              cualquier parte del mundo, y llevar ese mismo estándar a{" "}
              <span className="italic-display text-brand-blue">Centroamérica.</span>
            </p>
          </div>
        </div>
      </section>

      {/* VALORES */}
      <section className="reveal px-6 md:px-12 pb-24">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="display text-4xl md:text-5xl mb-10">
            Nuestros <span className="italic-display text-brand-blue">valores.</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {valores.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.titulo} className="rounded-2xl p-7 border border-black/10 bg-cream">
                  <Icon size={22} className="text-sun mb-4" />
                  <h3 className="display text-2xl mb-2">{v.titulo}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{v.texto}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUÉ HACEMOS */}
      <section className="reveal px-6 md:px-12 pb-24">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="display text-4xl md:text-5xl mb-10">
            Qué <span className="italic-display text-brand-blue">hacemos.</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {servicios.map((s) => (
              <Link
                key={s.titulo}
                href={s.link}
                className="group rounded-2xl p-8 bg-cream-warm border border-black/5 hover:bg-brand-blue hover:text-cream transition-colors"
              >
                <h3 className="display text-3xl mb-2">{s.titulo}</h3>
                <p className="text-sm leading-relaxed opacity-80 mb-5">{s.texto}</p>
                <span className="eyebrow inline-flex items-center gap-1 group-hover:text-sun">
                  {s.linkText} <ArrowUpRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CASOS (solo si hay) */}
      {DATOS.casos.length > 0 ? (
        <section className="reveal px-6 md:px-12 pb-24">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="display text-4xl md:text-5xl mb-10">
              Clientes que ya{" "}
              <span className="italic-display text-brand-blue">compraron.</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-4">
              {DATOS.casos.map((c, i) => (
                <div key={i} className="rounded-2xl p-7 bg-cream-warm border border-black/5">
                  {c.texto ? (
                    <p className="display text-xl leading-snug mb-4">“{c.texto}”</p>
                  ) : null}
                  <div className="text-sm font-medium">{c.nombre}</div>
                  <div className="text-xs text-ink-soft">
                    Desde {c.desde} · {c.compro}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* EQUIPO + CONTACTO */}
      <section className="reveal px-6 md:px-12 pb-28">
        <div className="max-w-[1000px] mx-auto bg-brand-blue text-cream rounded-3xl p-10 md:p-16 text-center">
          <div className="eyebrow text-sun mb-4">El equipo</div>

          <h2 className="display text-4xl md:text-5xl mb-5">
            Mario Rivas y{" "}
            <span className="italic-display text-sun">Carlos Díaz.</span>
          </h2>

          <p className="text-base opacity-85 max-w-[560px] mx-auto mb-8 font-light leading-relaxed">
            Asesores inmobiliarios con oficina en {DATOS.oficina.ciudad}.
            Escríbenos por WhatsApp y te respondemos el mismo día.
          </p>

          <div className="flex gap-3 justify-center flex-wrap mb-6">
            <WhatsAppLink
              href="https://wa.me/50379889533"
              className="bg-sun text-brand-blue-deep px-7 py-4 rounded-full text-sm font-semibold inline-flex items-center gap-2 hover:bg-sun-soft transition-colors"
            >
              <span>WhatsApp Mario - 7988-9533</span>
              <ArrowUpRight size={14} />
            </WhatsAppLink>

            <WhatsAppLink
              href="https://wa.me/50373963858"
              className="bg-cream text-brand-blue-deep px-7 py-4 rounded-full text-sm font-semibold inline-flex items-center gap-2 hover:bg-cream-warm transition-colors"
            >
              <span>WhatsApp Carlos - 7396-3858</span>
              <ArrowUpRight size={14} />
            </WhatsAppLink>
          </div>

          <Link href="/asesores" className="eyebrow text-cream/80 hover:text-sun">
            Conoce a los asesores →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}