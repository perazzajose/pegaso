// ===== Configuración de la organización =====
// Cambiando este archivo se reutiliza el sitio para otra protectora o como vitrina.
//
// modo: "ong"     → sitio propio de una protectora (Pegaso): formulario de adopción,
//                   solicitudes en el panel, donaciones, tránsito y voluntariado.
// modo: "vitrina" → sitio particular que solo muestra animales publicados en otros lados.
//                   Para adoptar, el botón lleva a la publicación original (enlace) o al
//                   WhatsApp de quien lo publicó (contacto). Se ocultan donar, ayudar y
//                   solicitudes. Todo se carga igual desde el panel (admin.html).
//
// Para pasar a vitrina: reemplazar el bloque de abajo por el bloque comentado del final
// (y cambiar título y og:image de index.html si se usa otro dominio).
window.ORG = {
  modo: "ong",
  nombre: "ONG Pegaso Chuy",
  nombreCorto: "Pegaso",
  subtitulo: "ONG para la protección animal",
  ciudad: "Chuy, Rocha",
  lema: "Protección, rescate y defensa de los animales",
  bajada: "Rescatados por la ONG Pegaso en el Chuy. Tocá a cualquiera para conocerlo y pedir su adopción.",
  descripcion:
    "Somos una organización sin fines de lucro que promueve la vida animal y lucha contra el maltrato. Rescatamos, curamos y buscamos hogares responsables para perros y gatos del Chuy y la zona.",
  logo: "img/logo.jpg",
  whatsapp: "", // ej: "59899123456" — completar con el número de la ONG
  facebook: "https://www.facebook.com/profile.php?id=100064331935724",
  colecta: "https://colectate.com.uy/index.php/colecta/participar/11942",
  supabaseUrl: "https://jsmfkzegsevznmflaqyk.supabase.co",
  supabaseKey: "sb_publishable_svOGh39SoZFI6ua8cNpZAA_jBCrXsg3", // clave pública (segura con RLS)
};

/* ===== Bloque listo para modo vitrina (si Pegaso no acepta) =====
window.ORG = {
  modo: "vitrina",
  nombre: "Adopciones Chuy",
  nombreCorto: "Adopciones Chuy",
  subtitulo: "Perros y gatos que buscan hogar",
  ciudad: "Chuy, Rocha",
  lema: "Todos los avisos de adopción de la zona en un solo lugar",
  bajada: "Avisos de adopción publicados en la zona. Tocá a cualquiera para ver la publicación original y contactar a quien lo publicó.",
  descripcion: "Reunimos en un solo lugar los avisos de adopción del Chuy y la zona para que más animales encuentren hogar.",
  logo: "",                      // sin logo: el encabezado muestra solo el nombre
  whatsapp: "",                  // contacto general del sitio (opcional)
  facebook: "",
  colecta: "",
  supabaseUrl: "https://jsmfkzegsevznmflaqyk.supabase.co",
  supabaseKey: "sb_publishable_svOGh39SoZFI6ua8cNpZAA_jBCrXsg3",
};
*/
