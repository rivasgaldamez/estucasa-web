import { defineField, defineType } from "sanity";

export default defineType({
  name: "avisoCinta",
  title: "Aviso de la cinta (Mercado en vivo)",
  type: "document",

  fields: [
    defineField({
      name: "tipo",
      title: "Tipo de aviso",
      type: "string",
      options: {
        list: [
          { title: "BUSCAMOS (requisito de un cliente)", value: "buscamos" },
          { title: "AVISO (noticia general)", value: "aviso" },
        ],
        layout: "radio",
      },
      initialValue: "buscamos",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "texto",
      title: "Texto que pasa en la cinta",
      description:
        "Corto y directo. Ej: Buscamos hotel en Concepción de Ataco. ¿Eres dueño y quieres vender?",
      type: "string",
      validation: (Rule) => Rule.required().max(120),
    }),

    defineField({
      name: "boton",
      title: "Texto del botón",
      description: "Ej: Contáctanos, Ofrécelo, Ver más",
      type: "string",
      initialValue: "Contáctanos",
    }),

    defineField({
      name: "propiedad",
      title: "Propiedad relacionada (opcional)",
      description:
        "Si eliges una, el aviso abre la ficha de esa propiedad en vez de WhatsApp.",
      type: "reference",
      to: [{ type: "propiedad" }],
    }),

    defineField({
      name: "mensajeWhatsapp",
      title: "Mensaje de WhatsApp (opcional)",
      description:
        "Lo que se escribe solo al abrir WhatsApp. Si lo dejas vacío, se usa el texto del aviso.",
      type: "text",
      rows: 2,
    }),

    defineField({
      name: "activo",
      title: "¿Mostrar en la cinta?",
      description: "Apágalo cuando el requisito ya se cumplió.",
      type: "boolean",
      initialValue: true,
    }),
  ],

  preview: {
    select: { title: "texto", tipo: "tipo", activo: "activo" },
    prepare({ title, tipo, activo }) {
      return {
        title: title || "Sin texto",
        subtitle: `${tipo === "aviso" ? "AVISO" : "BUSCAMOS"} · ${
          activo ? "Visible" : "Oculto"
        }`,
      };
    },
  },
});
