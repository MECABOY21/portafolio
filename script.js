const colors = ["#00a7b5", "#ff5f57", "#ffc857", "#7c3aed", "#18a058"];

const uniqueCardImages = {
  mouse: "assets/cards/unique/mouse.webp"
};

const motherboardParts = [
  {
    title: "Socket del CPU",
    description: "Base donde se instala el procesador. Sus contactos permiten que el CPU se comunique con memoria, chipset y buses.",
    source: "Villarreal, 2020",
    tag: "Procesamiento",
    imageKey: "cpu-socket"
  },
  {
    title: "Ranuras DIMM/RAM",
    description: "Conectores para módulos de memoria principal. Guardan temporalmente datos e instrucciones que el procesador usa con rapidez.",
    source: "Villarreal, 2020",
    tag: "Memoria",
    imageKey: "ram-slots"
  },
  {
    title: "Chipset o PCH",
    description: "Controlador que coordina comunicaciones entre CPU, almacenamiento, USB, red, audio y otros buses de entrada/salida.",
    source: "Villarreal, 2020",
    tag: "Control",
    imageKey: "chipset-pch"
  },
  {
    title: "Ranura PCIe x16",
    description: "Puerto de alta velocidad usado principalmente para tarjetas gráficas y otros dispositivos de expansión exigentes.",
    source: "Villarreal, 2020",
    tag: "Expansión",
    imageKey: "pcie-x16"
  },
  {
    title: "Ranuras PCIe x1",
    description: "Conectores para tarjetas de red, sonido, captura, adaptadores Wi-Fi u otros componentes de expansión.",
    source: "Villarreal, 2020",
    tag: "Expansión",
    imageKey: "pcie-x1"
  },
  {
    title: "Conector M.2",
    description: "Interfaz compacta para SSD NVMe o SATA y algunos módulos de comunicación. Aporta gran velocidad y ocupa poco espacio.",
    source: "Villarreal, 2020",
    tag: "Almacenamiento",
    imageKey: "m2-connector"
  },
  {
    title: "Puertos SATA",
    description: "Conectan discos duros, SSD SATA y unidades ópticas. Transportan datos entre la placa madre y el almacenamiento.",
    source: "Villarreal, 2020",
    tag: "Almacenamiento",
    imageKey: "sata-ports"
  },
  {
    title: "Conector ATX de 24 pines",
    description: "Entrada principal de energía desde la fuente de poder hacia la placa madre y sus circuitos.",
    source: "Villarreal, 2020",
    tag: "Energía",
    imageKey: "atx-24"
  },
  {
    title: "Conector EPS de CPU",
    description: "Alimenta directamente al procesador mediante líneas estables de energía, especialmente importante en equipos de alto rendimiento.",
    source: "Villarreal, 2020",
    tag: "Energía",
    imageKey: "eps-cpu"
  },
  {
    title: "VRM",
    description: "Módulo regulador de voltaje. Convierte y estabiliza la energía que recibe el procesador y otros componentes sensibles.",
    source: "Villarreal, 2020",
    tag: "Energía",
    imageKey: "vrm"
  },
  {
    title: "Chip BIOS/UEFI",
    description: "Guarda el firmware que inicia el equipo, detecta hardware y permite configurar opciones básicas del sistema.",
    source: "Villarreal, 2020",
    tag: "Firmware",
    imageKey: "bios-chip"
  },
  {
    title: "Batería CMOS",
    description: "Mantiene fecha, hora y configuración básica del firmware cuando el computador está apagado.",
    source: "Villarreal, 2020",
    tag: "Firmware",
    imageKey: "cmos-battery"
  },
  {
    title: "Panel trasero I/O",
    description: "Zona de puertos externos como USB, video, red, audio y antenas, usada para conectar periféricos.",
    source: "Villarreal, 2020",
    tag: "Conexión",
    imageKey: "rear-io"
  },
  {
    title: "Headers de ventiladores",
    description: "Conectores para ventiladores del CPU y del gabinete. Ayudan a controlar temperatura y estabilidad.",
    source: "Villarreal, 2020",
    tag: "Refrigeración",
    imageKey: "fan-headers"
  },
  {
    title: "Códec de audio",
    description: "Circuito encargado de procesar señales de sonido para entradas y salidas de audio analógicas o digitales.",
    source: "Villarreal, 2020",
    tag: "Multimedia",
    imageKey: "audio-codec"
  }
];

const devices = {
  entrada: [
    ["Teclado", "Permite introducir letras, números, comandos y atajos."],
    ["Mouse", "Controla el puntero y permite seleccionar, arrastrar o ejecutar acciones."],
    ["Micrófono", "Captura sonido para llamadas, grabaciones o comandos de voz."],
    ["Webcam", "Convierte imagen y video del entorno en datos digitales."],
    ["Escáner", "Digitaliza documentos o imágenes físicas."],
    ["Pantalla táctil", "Recibe pulsaciones y gestos directamente sobre la pantalla."],
    ["Lector de código", "Captura información codificada en barras o QR."],
    ["Tableta gráfica", "Permite dibujar o escribir con precisión mediante un lápiz digital."]
  ],
  salida: [
    ["Monitor", "Muestra imagen, texto, video e interfaces gráficas."],
    ["Impresora", "Produce copias físicas de documentos, imágenes o planos."],
    ["Altavoces", "Transforman señales digitales en sonido audible."],
    ["Audífonos", "Entregan audio de forma individual y privada."],
    ["Proyector", "Amplía la imagen del computador sobre una superficie."],
    ["Plotter", "Imprime gráficos técnicos, planos o piezas de gran formato."],
    ["Pantalla VR/AR", "Genera experiencias visuales inmersivas o aumentadas."]
  ],
  almacenamiento: [
    ["HDD", "Disco magnético de gran capacidad y costo bajo por gigabyte."],
    ["SSD SATA", "Unidad de estado sólido más rápida y resistente que un HDD tradicional."],
    ["SSD NVMe", "Almacenamiento de alto rendimiento conectado por PCIe."],
    ["Memoria USB", "Unidad portátil para mover archivos entre equipos."],
    ["Tarjeta SD", "Almacenamiento compacto usado en cámaras, celulares y dispositivos pequeños."],
    ["Disco externo", "Unidad conectada por USB o Thunderbolt para respaldo y transporte."],
    ["NAS o nube", "Almacenamiento en red que permite compartir, respaldar y acceder a datos remotamente."]
  ]
};

const softwareTypes = [
  {
    title: "Software de sistema",
    description: "Administra el hardware y ofrece servicios básicos para que otros programas funcionen. Incluye Windows, macOS y Linux.",
    tag: "Sistema operativo",
    examples: ["Windows 11", "Ubuntu Linux", "macOS"],
    source: "Silberschatz et al., 2006"
  },
  {
    title: "Software de aplicación",
    description: "Ayuda al usuario a realizar tareas concretas: documentos, presentaciones, navegación web, diseño, comunicación o gestión.",
    tag: "Office, navegador, diseño",
    examples: ["Microsoft Word", "Google Chrome", "Canva"],
    source: "Monterrubio-Hernández, 2023"
  },
  {
    title: "Software de programación",
    description: "Permite crear otros programas mediante editores, compiladores, intérpretes, depuradores, frameworks y gestores de paquetes.",
    tag: "IDE y herramientas",
    examples: ["Visual Studio Code", "GCC", "Node.js"],
    source: "Charte Ojeda, 2001"
  },
  {
    title: "Utilidades",
    description: "Mantienen y protegen el sistema: antivirus, copias de seguridad, compresores, limpieza, diagnóstico y monitoreo.",
    tag: "Mantenimiento",
    examples: ["Windows Defender", "7-Zip", "CrystalDiskInfo"],
    source: "Monterrubio-Hernández, 2023"
  },
  {
    title: "Controladores",
    description: "Drivers que permiten al sistema operativo comunicarse con impresoras, tarjetas gráficas, red, audio y otros dispositivos.",
    tag: "Drivers",
    examples: ["NVIDIA Driver", "Realtek Audio", "HP Printer Driver"],
    source: "Silberschatz et al., 2006"
  },
  {
    title: "Firmware",
    description: "Software integrado en dispositivos físicos. El BIOS/UEFI es un ejemplo clave porque participa en el arranque del equipo.",
    tag: "BIOS/UEFI",
    examples: ["UEFI", "BIOS AMI", "Firmware de SSD"],
    source: "Villarreal, 2020"
  }
];

const programmingTools = [
  {
    title: "Visual Studio Code",
    description: "Editor de código extensible para escribir, depurar y organizar proyectos con extensiones, terminal integrada y Git.",
    advantages: "Ligero, personalizable y muy usado.",
    disadvantages: "Depende de extensiones para algunas funciones avanzadas.",
    source: "Charte Ojeda, 2001"
  },
  {
    title: "Python",
    description: "Lenguaje interpretado usado en automatización, datos, inteligencia artificial, backend y aprendizaje de programación.",
    advantages: "Sintaxis clara y gran comunidad.",
    disadvantages: "Puede ser más lento que lenguajes compilados.",
    source: "Charte Ojeda, 2001"
  },
  {
    title: "Git",
    description: "Sistema de control de versiones que registra cambios, permite colaborar y recuperar estados anteriores del proyecto.",
    advantages: "Esencial para trabajo en equipo.",
    disadvantages: "Su curva de aprendizaje inicial puede confundir.",
    source: "Charte Ojeda, 2001"
  },
  {
    title: "JavaScript",
    description: "Lenguaje clave para crear interactividad web y aplicaciones de navegador, servidor o escritorio con ecosistemas modernos.",
    advantages: "Funciona en casi todos los navegadores.",
    disadvantages: "Su flexibilidad exige buenas prácticas.",
    source: "Charte Ojeda, 2001"
  },
  {
    title: "MySQL / PostgreSQL",
    description: "Sistemas gestores de bases de datos relacionales para guardar, consultar y relacionar información estructurada.",
    advantages: "Muy usados en sistemas empresariales.",
    disadvantages: "Requieren diseño cuidadoso de tablas y consultas.",
    source: "Charte Ojeda, 2001"
  },
  {
    title: "Java / JDK",
    description: "Lenguaje y kit de desarrollo usados para crear aplicaciones de escritorio, web, móviles y empresariales.",
    advantages: "Multiplataforma, estable y muy usado en empresas.",
    disadvantages: "Requiere comprender clases, objetos y configuración del entorno.",
    source: "Charte Ojeda, 2001"
  }
];

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function escapeSvgText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getVisualMotif(title, type) {
  const key = `${normalizeText(title)} ${normalizeText(type)}`;

  if (key.includes("cpu") || key.includes("chipset") || key.includes("bios") || key.includes("firmware")) return "chip";
  if (key.includes("ram") || key.includes("dimm") || key.includes("memoria")) return "memory";
  if (key.includes("pcie") || key.includes("ranura") || key.includes("m.2") || key.includes("sata")) return "slot";
  if (key.includes("atx") || key.includes("eps") || key.includes("vrm") || key.includes("energia")) return "power";
  if (key.includes("bateria") || key.includes("cmos")) return "battery";
  if (key.includes("i/o") || key.includes("usb") || key.includes("conexion")) return "ports";
  if (key.includes("ventilador") || key.includes("refrigeracion")) return "cooling";
  if (key.includes("audio") || key.includes("microfono") || key.includes("altavoces") || key.includes("audifonos")) return "audio";
  if (key.includes("teclado") || key.includes("mouse") || key.includes("tactil") || key.includes("tableta") || key.includes("lector") || key.includes("escaner") || key.includes("webcam")) return "input";
  if (key.includes("monitor") || key.includes("impresora") || key.includes("proyector") || key.includes("plotter") || key.includes("vr/ar")) return "output";
  if (key.includes("hdd") || key.includes("ssd") || key.includes("usb") || key.includes("sd") || key.includes("disco") || key.includes("nas") || key.includes("nube")) return "storage";
  if (key.includes("sistema operativo") || key.includes("sistema")) return "system";
  if (key.includes("aplicacion") || key.includes("office") || key.includes("navegador") || key.includes("diseño")) return "application";
  if (key.includes("programacion") || key.includes("visual studio") || key.includes("python") || key.includes("javascript") || key.includes("java") || key.includes("git")) return "code";
  if (key.includes("utilidades") || key.includes("mantenimiento")) return "utility";
  if (key.includes("controladores") || key.includes("drivers")) return "driver";
  if (key.includes("mysql") || key.includes("postgresql")) return "database";
  return "network";
}

function getRealImageKind(motif) {
  if (["input", "output", "audio"].includes(motif)) return "devices";
  if (["storage", "database"].includes(motif)) return "storage";
  if (["system", "application", "utility"].includes(motif)) return "software";
  if (["code", "driver", "network"].includes(motif)) return "programming";
  return "hardware";
}

function visualMarkup(motif, accent, secondary) {
  const common = `stroke="rgba(255,255,255,.9)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  const fillPanel = `fill="rgba(255,255,255,.9)" filter="url(#shadow)"`;

  const motifs = {
    chip: `
      <rect x="216" y="82" width="208" height="176" rx="24" ${fillPanel}/>
      <rect x="258" y="122" width="124" height="92" rx="14" fill="#111827"/>
      <path d="M196 118 H148 M196 164 H148 M196 210 H148 M444 118 H492 M444 164 H492 M444 210 H492 M254 62 V30 M320 62 V30 M386 62 V30 M254 310 V278 M320 310 V278 M386 310 V278" ${common}/>
      <circle cx="320" cy="168" r="28" fill="${accent}"/>
      <path d="M294 168 H346 M320 142 V194" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
    memory: `
      <rect x="118" y="104" width="404" height="126" rx="18" ${fillPanel}/>
      <path d="M154 230 V264 M218 230 V264 M282 230 V264 M346 230 V264 M410 230 V264 M474 230 V264" ${common}/>
      <rect x="156" y="136" width="58" height="48" rx="10" fill="#111827"/>
      <rect x="238" y="136" width="58" height="48" rx="10" fill="${accent}"/>
      <rect x="320" y="136" width="58" height="48" rx="10" fill="#111827"/>
      <rect x="402" y="136" width="58" height="48" rx="10" fill="${secondary}"/>
      <path d="M132 96 C214 38 401 38 508 94" ${common} opacity=".7"/>`,
    slot: `
      <rect x="94" y="116" width="452" height="54" rx="18" ${fillPanel}/>
      <rect x="136" y="196" width="338" height="36" rx="14" fill="rgba(17,24,39,.78)"/>
      <circle cx="170" cy="143" r="12" fill="${accent}"/>
      <circle cx="218" cy="143" r="12" fill="${secondary}"/>
      <circle cx="266" cy="143" r="12" fill="${accent}"/>
      <path d="M126 276 C210 224 304 300 388 246 C436 216 488 216 542 250" ${common}/>`,
    power: `
      <rect x="206" y="80" width="228" height="202" rx="26" ${fillPanel}/>
      <path d="M320 122 V184 M278 184 C278 216 300 238 320 238 C340 238 362 216 362 184" stroke="#111827" stroke-width="14" stroke-linecap="round"/>
      <path d="M174 178 H106 M466 178 H534 M320 60 V26 M320 316 V282" ${common}/>
      <circle cx="320" cy="178" r="92" fill="none" stroke="rgba(255,255,255,.42)" stroke-width="18"/>`,
    battery: `
      <circle cx="320" cy="174" r="102" ${fillPanel}/>
      <circle cx="320" cy="174" r="68" fill="#111827"/>
      <path d="M274 174 H366 M320 128 V220" stroke="${accent}" stroke-width="16" stroke-linecap="round"/>
      <path d="M160 174 H102 M538 174 H480 M226 68 L190 32 M414 280 L450 318" ${common}/>`,
    ports: `
      <rect x="122" y="80" width="144" height="198" rx="24" ${fillPanel}/>
      <rect x="304" y="88" width="214" height="62" rx="18" fill="rgba(255,255,255,.88)" filter="url(#shadow)"/>
      <rect x="304" y="186" width="214" height="62" rx="18" fill="rgba(17,24,39,.82)"/>
      <circle cx="194" cy="132" r="26" fill="#111827"/>
      <circle cx="194" cy="218" r="26" fill="${accent}"/>
      <path d="M338 119 H488 M338 217 H488" ${common}/>`,
    cooling: `
      <circle cx="320" cy="176" r="110" fill="rgba(255,255,255,.88)" filter="url(#shadow)"/>
      <circle cx="320" cy="176" r="28" fill="#111827"/>
      <path d="M320 78 C370 118 354 154 330 170 C382 166 416 196 438 246 C376 242 344 220 330 184 C314 232 272 246 216 238 C252 190 284 174 310 176 C268 146 262 104 286 52 C306 62 316 70 320 78Z" fill="${accent}" opacity=".95"/>
      <circle cx="320" cy="176" r="136" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="12"/>`,
    audio: `
      <path d="M176 210 H118 C102 210 90 198 90 182 V150 C90 134 102 122 118 122 H176 L260 70 V262 Z" ${fillPanel}/>
      <path d="M326 112 C362 144 362 208 326 240 M378 76 C436 126 436 226 378 276 M430 42 C512 112 512 240 430 310" ${common}/>
      <circle cx="250" cy="166" r="16" fill="${accent}"/>`,
    input: `
      <rect x="96" y="112" width="330" height="160" rx="24" ${fillPanel}/>
      <path d="M134 152 H388 M134 188 H388 M134 224 H312" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
      <rect x="454" y="104" width="78" height="168" rx="39" fill="rgba(17,24,39,.86)" filter="url(#shadow)"/>
      <path d="M493 124 V164" stroke="${accent}" stroke-width="8" stroke-linecap="round"/>`,
    output: `
      <rect x="120" y="78" width="400" height="214" rx="24" ${fillPanel}/>
      <rect x="156" y="114" width="328" height="134" rx="16" fill="#111827"/>
      <path d="M210 220 L280 154 L326 194 L376 128 L438 220" ${common}/>
      <path d="M276 292 H364 M320 292 V326" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`,
    storage: `
      <rect x="164" y="84" width="312" height="208" rx="28" ${fillPanel}/>
      <circle cx="320" cy="178" r="62" fill="#111827"/>
      <circle cx="320" cy="178" r="18" fill="${accent}"/>
      <path d="M234 250 H406 M220 112 H420" stroke="${secondary}" stroke-width="12" stroke-linecap="round"/>
      <path d="M448 278 L530 314" ${common}/>`,
    system: `
      <rect x="130" y="78" width="380" height="228" rx="28" ${fillPanel}/>
      <rect x="168" y="122" width="304" height="138" rx="18" fill="#111827"/>
      <path d="M198 158 H442 M198 196 H372 M198 234 H414" stroke="${accent}" stroke-width="12" stroke-linecap="round"/>
      <path d="M320 52 V20 M320 338 V306 M104 192 H62 M578 192 H536" ${common}/>`,
    application: `
      <rect x="104" y="88" width="160" height="170" rx="24" ${fillPanel}/>
      <rect x="286" y="66" width="250" height="224" rx="28" fill="rgba(17,24,39,.86)" filter="url(#shadow)"/>
      <path d="M132 132 H236 M132 174 H214 M132 216 H230" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
      <path d="M330 126 H490 M330 176 H442 M330 226 H474" stroke="${accent}" stroke-width="13" stroke-linecap="round"/>`,
    code: `
      <rect x="116" y="84" width="408" height="212" rx="26" fill="rgba(17,24,39,.88)" filter="url(#shadow)"/>
      <path d="M224 142 L170 188 L224 234 M416 142 L470 188 L416 234 M352 126 L292 252" ${common}/>
      <circle cx="166" cy="118" r="10" fill="${accent}"/>
      <circle cx="202" cy="118" r="10" fill="${secondary}"/>
      <circle cx="238" cy="118" r="10" fill="#fff"/>`,
    utility: `
      <circle cx="320" cy="178" r="108" ${fillPanel}/>
      <path d="M320 94 V130 M320 226 V262 M236 178 H272 M368 178 H404 M260 118 L286 144 M354 212 L380 238 M380 118 L354 144 M286 212 L260 238" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
      <circle cx="320" cy="178" r="42" fill="${accent}"/>
      <path d="M120 276 C198 238 218 314 300 276 C384 236 438 306 520 250" ${common}/>`,
    driver: `
      <rect x="112" y="96" width="416" height="164" rx="26" ${fillPanel}/>
      <path d="M160 178 H480 M210 126 V230 M320 126 V230 M430 126 V230" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
      <circle cx="210" cy="178" r="24" fill="${accent}"/>
      <circle cx="320" cy="178" r="24" fill="${secondary}"/>
      <circle cx="430" cy="178" r="24" fill="${accent}"/>
      <path d="M320 72 V34 M320 322 V284" ${common}/>`,
    database: `
      <ellipse cx="320" cy="100" rx="150" ry="48" ${fillPanel}/>
      <path d="M170 100 V236 C170 262 238 286 320 286 C402 286 470 262 470 236 V100" fill="rgba(255,255,255,.86)" filter="url(#shadow)"/>
      <path d="M170 158 C170 184 238 208 320 208 C402 208 470 184 470 158 M170 218 C170 244 238 268 320 268 C402 268 470 244 470 218" stroke="#111827" stroke-width="10" fill="none"/>
      <circle cx="320" cy="100" r="16" fill="${accent}"/>`,
    network: `
      <circle cx="174" cy="184" r="42" ${fillPanel}/>
      <circle cx="320" cy="108" r="52" fill="rgba(17,24,39,.86)" filter="url(#shadow)"/>
      <circle cx="466" cy="214" r="48" fill="rgba(255,255,255,.88)" filter="url(#shadow)"/>
      <path d="M210 164 L276 132 M362 136 L430 190 M220 198 L420 220" ${common}/>
      <circle cx="320" cy="108" r="14" fill="${accent}"/>`
  };

  return motifs[motif] || motifs.network;
}

function motherboardPartMarkup(imageKey, accent, secondary, deep) {
  const board = `fill="rgba(15,23,42,.9)" stroke="rgba(255,255,255,.18)" stroke-width="4"`;
  const panel = `fill="rgba(255,255,255,.9)" filter="url(#shadow)"`;
  const line = `stroke="rgba(255,255,255,.72)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  const dark = `fill="rgba(15,23,42,.92)" filter="url(#shadow)"`;

  const parts = {
    "cpu-socket": `
      <rect x="190" y="76" width="260" height="210" rx="22" ${panel}/>
      <rect x="232" y="116" width="176" height="132" rx="14" fill="none" stroke="#111827" stroke-width="12"/>
      <rect x="268" y="148" width="104" height="68" rx="10" fill="${accent}"/>
      <path d="M160 116 H118 M160 168 H118 M160 220 H118 M482 116 H522 M482 168 H522 M482 220 H522 M246 54 V28 M320 54 V28 M394 54 V28 M246 334 V302 M320 334 V302 M394 334 V302" ${line}/>` ,
    "ram-slots": `
      <rect x="108" y="84" width="424" height="70" rx="16" ${panel}/>
      <rect x="108" y="190" width="424" height="70" rx="16" ${panel}/>
      <path d="M152 112 H488 M152 218 H488" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
      <path d="M180 154 V180 M246 154 V180 M312 154 V180 M378 154 V180 M444 154 V180" ${line}/>
      <circle cx="506" cy="119" r="12" fill="${accent}"/>
      <circle cx="506" cy="225" r="12" fill="${secondary}"/>`,
    "chipset-pch": `
      <rect x="214" y="88" width="212" height="190" rx="24" ${dark}/>
      <rect x="250" y="126" width="140" height="114" rx="14" fill="${accent}"/>
      <path d="M182 118 H138 M182 178 H138 M182 238 H138 M458 118 H502 M458 178 H502 M458 238 H502" ${line}/>
      <path d="M270 152 H370 M270 184 H370 M270 216 H334" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
    "pcie-x16": `
      <rect x="80" y="134" width="480" height="56" rx="18" ${panel}/>
      <rect x="132" y="148" width="248" height="28" rx="8" fill="#111827"/>
      <rect x="406" y="148" width="94" height="28" rx="8" fill="${accent}"/>
      <path d="M126 246 H514 M168 104 V76 M500 104 V76" ${line}/>
      <circle cx="104" cy="162" r="12" fill="${secondary}"/>`,
    "pcie-x1": `
      <rect x="132" y="88" width="230" height="46" rx="14" ${panel}/>
      <rect x="132" y="166" width="230" height="46" rx="14" ${panel}/>
      <rect x="132" y="244" width="230" height="46" rx="14" ${panel}/>
      <rect x="172" y="101" width="110" height="20" rx="6" fill="#111827"/>
      <rect x="172" y="179" width="110" height="20" rx="6" fill="${accent}"/>
      <rect x="172" y="257" width="110" height="20" rx="6" fill="#111827"/>
      <path d="M408 112 H516 M408 190 H516 M408 268 H516" ${line}/>` ,
    "m2-connector": `
      <rect x="112" y="150" width="416" height="62" rx="18" ${panel}/>
      <rect x="152" y="164" width="286" height="34" rx="8" fill="#111827"/>
      <circle cx="488" cy="181" r="18" fill="${accent}"/>
      <path d="M156 116 H468 M156 246 H468 M104 181 H66" ${line}/>
      <rect x="208" y="170" width="48" height="22" rx="5" fill="${secondary}"/>`,
    "sata-ports": `
      <rect x="148" y="76" width="126" height="218" rx="22" ${panel}/>
      <rect x="366" y="76" width="126" height="218" rx="22" ${panel}/>
      <rect x="180" y="112" width="62" height="44" rx="10" fill="#111827"/>
      <rect x="180" y="204" width="62" height="44" rx="10" fill="${accent}"/>
      <rect x="398" y="112" width="62" height="44" rx="10" fill="${secondary}"/>
      <rect x="398" y="204" width="62" height="44" rx="10" fill="#111827"/>
      <path d="M274 134 H366 M274 226 H366" ${line}/>` ,
    "atx-24": `
      <rect x="198" y="66" width="244" height="236" rx="24" ${panel}/>
      ${Array.from({ length: 24 }, (_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        return `<rect x="${234 + col * 44}" y="${98 + row * 30}" width="24" height="18" rx="5" fill="${row % 2 ? accent : "#111827"}"/>`;
      }).join("")}
      <path d="M168 184 H106 M472 184 H534 M320 56 V28 M320 334 V306" ${line}/>` ,
    "eps-cpu": `
      <rect x="226" y="86" width="188" height="188" rx="24" ${panel}/>
      ${Array.from({ length: 8 }, (_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        return `<rect x="${258 + col * 34}" y="${130 + row * 58}" width="22" height="30" rx="6" fill="${i % 2 ? accent : "#111827"}"/>`;
      }).join("")}
      <path d="M188 180 H118 M452 180 H522 M272 74 V38 M368 74 V38" ${line}/>
      <circle cx="320" cy="180" r="96" fill="none" stroke="rgba(255,255,255,.32)" stroke-width="16"/>`,
    "vrm": `
      <rect x="152" y="82" width="96" height="210" rx="18" ${dark}/>
      <rect x="280" y="82" width="96" height="210" rx="18" ${dark}/>
      <rect x="408" y="82" width="96" height="210" rx="18" ${dark}/>
      <path d="M200 118 V256 M328 118 V256 M456 118 V256" stroke="${accent}" stroke-width="13" stroke-linecap="round"/>
      <path d="M112 188 H528 M200 58 V34 M456 318 V292" ${line}/>` ,
    "bios-chip": `
      <rect x="210" y="90" width="220" height="184" rx="18" ${dark}/>
      <path d="M166 126 H118 M166 178 H118 M166 230 H118 M474 126 H522 M474 178 H522 M474 230 H522" ${line}/>
      <rect x="262" y="136" width="116" height="84" rx="12" fill="${accent}"/>
      <path d="M286 166 H354 M286 194 H330" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`,
    "cmos-battery": `
      <circle cx="320" cy="180" r="112" ${panel}/>
      <circle cx="320" cy="180" r="76" fill="#d6dbe7" stroke="#111827" stroke-width="10"/>
      <path d="M270 180 H370 M320 130 V230" stroke="${accent}" stroke-width="15" stroke-linecap="round"/>
      <path d="M158 180 H96 M544 180 H482 M222 74 L188 40 M418 286 L452 320" ${line}/>` ,
    "rear-io": `
      <rect x="108" y="74" width="150" height="220" rx="24" ${panel}/>
      <rect x="300" y="92" width="224" height="58" rx="16" ${panel}/>
      <rect x="300" y="200" width="224" height="58" rx="16" ${dark}/>
      <circle cx="184" cy="130" r="24" fill="#111827"/>
      <circle cx="184" cy="238" r="24" fill="${accent}"/>
      <path d="M336 121 H488 M336 229 H488" ${line}/>` ,
    "fan-headers": `
      <circle cx="320" cy="178" r="108" ${panel}/>
      <circle cx="320" cy="178" r="28" fill="#111827"/>
      <path d="M320 80 C372 120 354 154 330 170 C382 166 416 196 438 246 C376 242 344 220 330 184 C314 232 272 246 216 238 C252 190 284 174 310 176 C268 146 262 104 286 54 C306 62 316 70 320 80Z" fill="${accent}"/>
      <rect x="462" y="120" width="66" height="116" rx="14" ${dark}/>
      <path d="M482 148 H508 M482 178 H508 M482 208 H508" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
    "audio-codec": `
      <path d="M172 214 H116 C100 214 88 202 88 186 V150 C88 134 100 122 116 122 H172 L262 70 V266 Z" ${panel}/>
      <rect x="306" y="96" width="128" height="164" rx="18" ${dark}/>
      <path d="M326 126 C362 152 362 208 326 234 M380 84 C440 134 440 226 380 276 M460 126 H534 M460 216 H534" ${line}/>
      <circle cx="250" cy="168" r="16" fill="${accent}"/>`
  };

  return `
    <rect x="28" y="24" width="584" height="312" rx="32" ${board}/>
    <path d="M80 286 C144 222 204 258 270 188 C344 110 420 164 558 86" ${line} opacity=".45"/>
    <path d="M88 76 H182 M462 292 H548 M92 286 H154 M492 76 H552" ${line} opacity=".35"/>
    ${parts[imageKey] || parts["chipset-pch"]}
    <circle cx="82" cy="78" r="10" fill="${accent}"/>
    <circle cx="558" cy="288" r="10" fill="${secondary}"/>
  `;
}

function buildMotherboardImage(item, index) {
  const color = colors[index % colors.length];
  const secondary = colors[(index + 2) % colors.length];
  const deep = colors[(index + 3) % colors.length];
  const imageTitle = escapeSvgText(item.title);
  const imageTag = escapeSvgText(item.tag);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${color}"/>
          <stop offset="54%" stop-color="${secondary}"/>
          <stop offset="100%" stop-color="${deep}"/>
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#020617" flood-opacity=".32"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="34" fill="url(#bg)"/>
      <circle cx="594" cy="42" r="120" fill="rgba(255,255,255,.18)"/>
      <circle cx="58" cy="330" r="130" fill="rgba(15,23,42,.18)"/>
      ${motherboardPartMarkup(item.imageKey, color, secondary, deep)}
      <rect x="44" y="286" width="552" height="50" rx="16" fill="rgba(15,23,42,.88)"/>
      <text x="68" y="318" font-family="Arial, sans-serif" font-size="21" font-weight="800" fill="#fff">${imageTitle}</text>
      <text x="572" y="318" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#fff" text-anchor="end">${imageTag}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function buildCardImage(item, index, type) {
  const { title } = item;
  const color = colors[index % colors.length];
  const secondary = colors[(index + 2) % colors.length];
  const deep = colors[(index + 3) % colors.length];
  const motif = getVisualMotif(title, type);
  if (item.imageKey) return buildMotherboardImage(item, index);

  const uniqueImage = uniqueCardImages[normalizeText(title)];
  if (uniqueImage) return uniqueImage;

  const photoKind = getRealImageKind(motif);
  const photoIndex = String((index % 5) + 1).padStart(2, "0");
  return `assets/cards/scenes/${photoKind}-${photoIndex}.webp`;

  const shortTitle = title
    .replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9/ ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .join(" ");
  const shortType = type.split(/[,/]/)[0].trim();
  const imageTitle = escapeSvgText(shortTitle);
  const imageType = escapeSvgText(shortType);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${color}"/>
          <stop offset="58%" stop-color="${secondary}"/>
          <stop offset="100%" stop-color="${deep}"/>
        </linearGradient>
        <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse">
          <path d="M 42 0 H 0 V 42" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2"/>
          <circle cx="21" cy="21" r="3" fill="rgba(255,255,255,.24)"/>
        </pattern>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#111827" flood-opacity=".35"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="34" fill="url(#bg)"/>
      <rect width="640" height="360" fill="url(#grid)" opacity=".7"/>
      <path d="M58 288 C126 186 194 246 270 144 C344 44 430 106 582 48" fill="none" stroke="rgba(255,255,255,.32)" stroke-width="16" stroke-linecap="round"/>
      <path d="M80 60 L180 28 L214 82 L318 36 L428 72 L548 34" fill="none" stroke="rgba(17,24,39,.22)" stroke-width="10" stroke-linecap="round"/>
      ${visualMarkup(motif, color, secondary)}
      <rect x="82" y="258" width="476" height="54" rx="14" fill="rgba(17,24,39,.82)"/>
      <text x="112" y="292" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="#fff">${imageType}</text>
      <text x="558" y="292" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="#fff" text-anchor="end">${imageTitle}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function cardTemplate(item, index, type = "Concepto") {
  const color = colors[index % colors.length];
  const shadow = `${color}55`;
  const tilt = index % 2 === 0 ? "-1.2deg" : "1deg";
  return `
    <article class="component-card reveal" style="--card-color:${color}; --card-shadow:${shadow}; --tilt:${tilt}">
      <div class="card-image">
        <img src="${buildCardImage(item, index, type)}" alt="Imagen de ${item.title}" loading="lazy">
      </div>
      <span class="card-kicker">${type}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      ${item.examples ? `<div class="example-list" aria-label="Ejemplos de ${item.title}">
        <strong>Ejemplos:</strong>
        ${item.examples.map((example) => `<span>${example}</span>`).join("")}
      </div>` : ""}
      ${item.advantages ? `<p><strong>Ventaja:</strong> ${item.advantages}<br><strong>Desventaja:</strong> ${item.disadvantages}</p>` : ""}
      <small>Fuente APA: ${item.source}</small>
      ${item.button ? "<button type=\"button\" aria-label=\"Seleccionar parte\"></button>" : ""}
    </article>
  `;
}

function renderParts() {
  const grid = document.querySelector("#partsGrid");
  grid.innerHTML = motherboardParts
    .map((part, index) => cardTemplate({ ...part, button: true }, index, part.tag))
    .join("");

  grid.querySelectorAll(".component-card").forEach((card, index) => {
    card.addEventListener("click", () => selectPart(index));
  });
}

function selectPart(index) {
  const part = motherboardParts[index];
  document.querySelector("#part-title").textContent = part.title;
  document.querySelector("#part-description").textContent = part.description;
  document.querySelector("#part-source").textContent = `Fuente: ${part.source}`;
}

function renderDevices(category = "entrada") {
  const grid = document.querySelector("#deviceGrid");
  grid.innerHTML = devices[category]
    .map(([title, description], index) => cardTemplate({
      title,
      description,
      source: "Monterrubio-Hernández, 2023"
    }, index, category))
    .join("");
  observeReveals();
}

function renderSoftware() {
  document.querySelector("#softwareGrid").innerHTML = softwareTypes
    .map((item, index) => cardTemplate(item, index, item.tag))
    .join("");
}

function renderTools() {
  document.querySelector("#toolGrid").innerHTML = programmingTools
    .map((item, index) => cardTemplate(item, index, "Herramienta"))
    .join("");
}

function setupTabs() {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab-button").forEach((tab) => {
        tab.classList.remove("active");
        tab.setAttribute("aria-selected", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-selected", "true");
      renderDevices(button.dataset.category);
    });
  });
}

function setupNav() {
  const nav = document.querySelector(".nav-shell");
  const toggle = document.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function updateScrollMeter() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  document.querySelector(".scroll-meter").style.width = `${progress}%`;
}

let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
  }

  document.querySelectorAll(".reveal:not(.visible)").forEach((element) => {
    revealObserver.observe(element);
  });
}

function setupCardTilt() {
  const canHover = window.matchMedia("(hover: hover)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reducedMotion) return;

  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest(".component-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - .5) * 8;
    const y = ((event.clientY - rect.top) / rect.height - .5) * -8;
    card.style.transform = `perspective(700px) rotateX(${y}deg) rotateY(${x}deg) translateY(-6px)`;
  });

  document.addEventListener("pointerout", (event) => {
    const card = event.target.closest(".component-card");
    if (!card) return;
    card.style.transform = "";
  });
}

renderParts();
renderDevices();
renderSoftware();
renderTools();
setupTabs();
setupNav();
setupCardTilt();
observeReveals();
selectPart(0);
updateScrollMeter();

window.addEventListener("scroll", updateScrollMeter, { passive: true });
