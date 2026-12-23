// Configuración editable de Carburadores Pinedo
window.CONFIG = {
  nombre: "Carburadores Pinedo",
  whatsapp: "51935781665",
  telefonoVisible: "935 781 665",
  correo: "miguel_agl@hotmail.com",
  direccion: "Jirón Alexander Von Humboldt 293, La Victoria, 15033, Lima, Perú",
  maps: "https://www.google.com/maps/search/?api=1&query=Jir%C3%B3n+Alexander+Von+Humboldt+293,+La+Victoria,+15033,+Lima,+Per%C3%BA",
  pagos: ["Yape", "Plin", "Transferencia", "Efectivo"],

  // ===== COMPLETAR =====
  facebook: "https://www.facebook.com/profile.php?id=100056363423138",    // URL exacta, ej. "https://www.facebook.com/tu.pagina" (vacío = búsqueda por nombre)
  instagram: "",   // ej. "https://www.instagram.com/usuario"
  tiktok: "",      // ej. "https://www.tiktok.com/@usuario"
  catalogoPdf: "assets/catalogo.pdf",  // sube el archivo con ese nombre

  hero: "assets/productos/carb-24.jpg",

  // ===== VITRINA: 6 piezas destacadas (edita título, specs y mensaje) =====
  vitrina: [
    { id: "japones-doble", title: "Carburador japonés doble cuerpo", image: "assets/productos/carb-08.jpg",
      specs: ["Doble cuerpo", "Aplicación: Automóviles", "Revisión de taller"],
      waMessage: "Hola, quiero cotizar el carburador japonés doble cuerpo." },
    { id: "japones-superior", title: "Carburador japonés restaurado", image: "assets/productos/carb-09.jpg",
      specs: ["Origen japonés", "Aplicación: Automóviles", "Limpieza y calibración"],
      waMessage: "Hola, quiero cotizar el carburador japonés restaurado." },
    { id: "set-4-horizontales", title: "Set de 4 carburadores horizontales", image: "assets/productos/carb-12.jpg",
      specs: ["4 carburadores con trompetas", "Aplicación: Automóviles", "Revisión de taller"],
      waMessage: "Hola, quiero cotizar el set de 4 carburadores horizontales." },
    { id: "par-dobles", title: "Par de carburadores dobles", image: "assets/productos/carb-03.jpg",
      specs: ["Par de doble cuerpo", "Aplicación: Automóviles", "Revisión de taller"],
      waMessage: "Hola, quiero cotizar el par de carburadores dobles." },
    { id: "edelbrock", title: "Carburador Edelbrock", image: "assets/productos/carb-21.jpg",
      specs: ["Cuádruple", "Aplicación: Automóviles", "Revisión de taller"],
      waMessage: "Hola, quiero cotizar el carburador Edelbrock." },
    { id: "kit-diafragmas", title: "Kit de diafragmas y repuestos", image: "assets/productos/carb-26.jpg",
      specs: ["Diafragmas y membranas", "Repuestos japoneses", "Consulta compatibilidad"],
      waMessage: "Hola, quiero consultar el kit de diafragmas y repuestos." }
  ]

  // ===== LISTADO SECUNDARIO (solo para armar assets/catalogo.pdf; no se muestra en la web) =====
  // carb-01 Carburador cuádruple restaurado
  // carb-04 Carburadores dobles, vista lateral
  // carb-05 Carburadores dobles en banco
  // carb-06 Carburador japonés con ahogador
  // carb-07 Múltiple con 4 carburadores
  // carb-11 Trompetas de admisión x4
  // carb-13 Múltiple de admisión
  // carb-14 Set de 4 carburadores, vista lateral
  // carb-17 Carburador de doble garganta
  // carb-18 Carburadores dobles con trompetas
  // carb-19 Carburadores con múltiple de escape
  // carb-20 Cuerpo de carburador cuádruple
  // carb-22 Carburador en reparación
  // carb-23 Motor con carburador y filtro cromado
  // carb-25 Jets y repuestos de latón
  // (duplicados: carb-10=06, carb-15=11, carb-16=12; carb-02 imagen de catálogo con barras negras)
};
