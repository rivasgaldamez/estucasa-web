// Países donde publica ES Tu Casa
export const PAISES: Record<string, { nombre: string; bandera: string }> = {
  SV: { nombre: "El Salvador", bandera: "🇸🇻" },
  GT: { nombre: "Guatemala", bandera: "🇬🇹" },
  BZ: { nombre: "Belice", bandera: "🇧🇿" },
};

// Si la propiedad no tiene país, se toma como El Salvador
export function getPais(codigo?: string) {
  return PAISES[codigo || "SV"] || PAISES.SV;
}

// Unidad del terreno: la que elegiste en Sanity, o la típica de cada país
export function getUnidadTerreno(unidad?: string, pais?: string) {
  if (unidad) return unidad;
  if (pais === "GT") return "m²";
  if (pais === "BZ") return "acres";
  return "v²";
}
