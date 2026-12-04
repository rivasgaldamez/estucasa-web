// ===== DATOS DE LA EMPRESA — edita aquí =====

export const DATOS = {
  fundacion: "2018",

  oficina: {
    linea1: "Reparto Los Rosales, Boulevard Constitución",
    ciudad: "San Salvador, El Salvador",
  },

  zonas: ["San Salvador", "La Libertad", "Sonsonate"],

  // Cifras: déjalo vacío [] para que no se muestre la sección.
  // Ejemplo: { valor: "+120", label: "Propiedades vendidas" }
  cifras: [] as { valor: string; label: string }[],

  // Casos reales de clientes: déjalo vacío [] para ocultarlo.
  // Ejemplo: { nombre: "Familia R.", desde: "Los Ángeles, EE.UU.", compro: "Casa en Santa Tecla", texto: "Compramos sin viajar." }
  casos: [] as { nombre: string; desde: string; compro: string; texto?: string }[],
};