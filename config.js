// Configuración editable de Carburadores Pinedo
window.CONFIG = {
  nombre: "Carburadores Pinedo",
  whatsapp: "51935781665",
  telefonoVisible: "935 781 665",
  correo: "miguel_agl@hotmail.com",
  direccion: "Jirón Alexander Von Humboldt 293, La Victoria, 15033, Lima, Perú",
  maps: "https://www.google.com/maps/search/?api=1&query=Jir%C3%B3n+Alexander+Von+Humboldt+293,+La+Victoria,+15033,+Lima,+Per%C3%BA",
  pagos: ["Yape", "Plin", "Transferencia", "Efectivo"],
  stockTexto: "Amplio stock en vitrina y taller",
  disponibilidadTexto: "Disponibilidad sujeta a verificación por WhatsApp",

  // ===== COMPLETAR =====
  facebook: "https://www.facebook.com/profile.php?id=100056363423138",
  facebookEmbed: false, // true solo si es una Página de Facebook (no un perfil personal)
  instagram: "",   // ej. "https://www.instagram.com/usuario"
  tiktok: "",      // ej. "https://www.tiktok.com/@usuario"
  catalogoPdf: "assets/catalogo.pdf",  // se genera con: python tools/build_assets.py

  hero: "assets/productos/carb-24.jpg",

  // ===== VITRINA WEB (filtros por `categoria`: seminuevos | nuevos | repuestos). Ajusta según tu stock real =====
  categorias: [["todo","Todo"],["seminuevos","Seminuevos"],["nuevos","Nuevos"],["repuestos","Repuestos"]],
  vitrina: [
    { id: "doble-cuerpo", categoria: "seminuevos", title: "Carburador doble cuerpo", image: "assets/productos/carb-08.jpg",
      specs: ["Doble cuerpo", "Aplicación: Automóviles", "Revisión de taller"],
      waMessage: "Hola, quiero cotizar el carburador doble cuerpo." },
    { id: "restaurado", categoria: "seminuevos", title: "Carburador restaurado", image: "assets/productos/carb-09.jpg",
      specs: ["Restaurado", "Aplicación: Automóviles", "Limpieza y calibración"],
      waMessage: "Hola, quiero cotizar el carburador restaurado." },
    { id: "set-4-horizontales", categoria: "seminuevos", title: "Set de 4 carburadores horizontales", image: "assets/productos/carb-12.jpg",
      specs: ["4 carburadores con trompetas", "Aplicación: Automóviles", "Revisión de taller"],
      waMessage: "Hola, quiero cotizar el set de 4 carburadores horizontales." },
    { id: "par-dobles", categoria: "seminuevos", title: "Par de carburadores dobles", image: "assets/productos/carb-03.jpg",
      specs: ["Par de doble cuerpo", "Aplicación: Automóviles", "Revisión de taller"],
      waMessage: "Hola, quiero cotizar el par de carburadores dobles." },
    { id: "edelbrock", categoria: "seminuevos", title: "Carburador Edelbrock", image: "assets/productos/carb-21.jpg",
      specs: ["Cuádruple", "Aplicación: Automóviles", "Revisión de taller"],
      waMessage: "Hola, quiero cotizar el carburador Edelbrock." },
    { id: "kit-diafragmas", categoria: "repuestos", title: "Kit de diafragmas y repuestos", image: "assets/productos/carb-26.jpg",
      specs: ["Diafragmas y membranas", "Repuestos de carburador", "Consulta compatibilidad"],
      waMessage: "Hola, quiero consultar el kit de diafragmas y repuestos." },
    { id: "jets-laton", categoria: "repuestos", title: "Jets y repuestos de latón", image: "assets/productos/carb-25.jpg",
      specs: ["Jets y boquillas", "Repuestos de carburador", "Consulta compatibilidad"],
      waMessage: "Hola, quiero consultar los jets y repuestos de latón." }
  ],

  // ===== RESTO DE FOTOS: solo para armar assets/catalogo.pdf (no se muestran en la web) =====
  catalogo: [
    ["assets/productos/carb-01.jpg", "Carburador cuádruple restaurado"],
    ["assets/productos/carb-04.jpg", "Carburadores dobles, vista lateral"],
    ["assets/productos/carb-05.jpg", "Carburadores dobles en banco"],
    ["assets/productos/carb-06.jpg", "Carburador con ahogador"],
    ["assets/productos/carb-07.jpg", "Múltiple con 4 carburadores"],
    ["assets/productos/carb-11.jpg", "Trompetas de admisión x4"],
    ["assets/productos/carb-13.jpg", "Múltiple de admisión"],
    ["assets/productos/carb-14.jpg", "Set de 4 carburadores, vista lateral"],
    ["assets/productos/carb-17.jpg", "Carburador de doble garganta"],
    ["assets/productos/carb-18.jpg", "Carburadores dobles con trompetas"],
    ["assets/productos/carb-19.jpg", "Carburadores con múltiple de escape"],
    ["assets/productos/carb-20.jpg", "Cuerpo de carburador cuádruple"],
    ["assets/productos/carb-22.jpg", "Carburador en reparación"],
    ["assets/productos/carb-23.jpg", "Motor con carburador y filtro cromado"],
    ["assets/productos/carb-24.jpg", "Carburador cromado montado en motor"],
    // Excluidas: carb-10=06, carb-15=11, carb-16=12 (duplicados); carb-02 (imagen genérica con barras negras)
  ]
};




