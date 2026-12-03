// Cómo se nombra a un animal en el sitio.
// Muchos son abandonados y no tienen nombre: en ese caso se describe ("Perra mediana")
// y se usa su número (N.º 7) para identificarlo en solicitudes y mensajes.
(function () {
  const fem = a => a.sexo === "Hembra";
  function tipo(a) {
    if (a.especie === "Perro") return fem(a) ? "Perra" : "Perro";
    if (a.especie === "Gato") return fem(a) ? "Gata" : "Gato";
    return "Animal";
  }
  function tamano(a) {
    if (!a.tamano) return "";
    if (a.tamano === "Grande") return "grande";
    return (fem(a) ? a.tamano.replace(/o$/, "a") : a.tamano).toLowerCase();
  }
  // Título visible: el nombre si tiene, si no "Perra mediana"
  window.tituloAnimal = a => (a.nombre && a.nombre.trim()) || [tipo(a), tamano(a)].filter(Boolean).join(" ");
  // Número de referencia
  window.nroAnimal = a => (a.nro ? "N.º " + a.nro : "");
  // Para mensajes: "Luna (N.º 3)" o "Perra mediana N.º 7"
  window.refAnimal = a => a.nombre && a.nombre.trim()
    ? `${a.nombre.trim()}${a.nro ? ` (N.º ${a.nro})` : ""}`
    : [tituloAnimal(a), nroAnimal(a)].filter(Boolean).join(" ");
  // "a Luna" / "a esta perra" / "a este perro"
  window.aQuien = a => a.nombre && a.nombre.trim()
    ? "a " + a.nombre.trim()
    : (fem(a) ? "a esta " : "a este ") + tipo(a).toLowerCase();
})();
