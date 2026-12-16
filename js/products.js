/**
 * MATILDA Boutique - Catálogo Oficial de Productos
 * Contiene únicamente las prendas reales provistas en la colección fotográfica.
 * Cada prenda posee su fotografía original, referencia, color visible y detalles auténticos.
 */

const PRODUCTS = [
  {
    id: 1,
    slug: 'corset-blanco-encaje-tiras',
    referencia: 'MAT-COR-001',
    nombre: 'Corset Blanco con Encaje y Tiras Finas',
    categoria: 'Corsets',
    precio: 149990,
    imagen: 'imagenes/file-folio_32J0zwr.jpg',
    color: 'Blanco',
    colorHex: '#FFFFFF',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    descripcion: 'Corset estructurado de silueta entallada con costuras verticales de corsetería. Presenta delicado ribete de encaje floral en el escote recto y en el bajo en pico estilizador, con tirantes espagueti regulables.',
    detalles: [
      'Silueta estructurada con varillas de soporte',
      'Escote recto con remate de encaje bordado floral',
      'Bajo en pico tipo corsé clásico',
      'Tirantes delgados ajustables',
      'Cierre posterior ajustable'
    ]
  },
  {
    id: 2,
    slug: 'corset-rojo-escote-corazon-drapeado',
    referencia: 'MAT-COR-002',
    nombre: 'Corset Rojo Escote Corazón Copas Drapeadas',
    categoria: 'Corsets',
    precio: 159990,
    imagen: 'imagenes/file-folio_5qB3qgk.jpg',
    color: 'Rojo',
    colorHex: '#D91E2A',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'FAVORITO',
    descripcion: 'Corset en tejido satén stretch en tono rojo escarlata vibrante. Copas preformadas con fruncido vertical estilizado, tirantes anchos con drapeado en hombros y bajo en punta pronunciada.',
    detalles: [
      'Copas preformadas con efecto realce y fruncido',
      'Tirantes anchos con pliegues drapeados',
      'Varillas laterales para ajuste impecable',
      'Tejido con brillo satinado sutil y elasticidad',
      'Bajo en pico estilizador'
    ]
  },
  {
    id: 3,
    slug: 'bustier-crop-top-encaje-negro',
    referencia: 'MAT-COR-003',
    nombre: 'Bustier Crop Top en Encaje Floral Negro',
    categoria: 'Corsets',
    precio: 139990,
    imagen: 'imagenes/file-folio_6kEMAFn.jpg',
    color: 'Negro',
    colorHex: '#1A1A1A',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'TENDENCIA',
    descripcion: 'Bustier crop elaborado íntegramente en fino encaje de blonda floral color negro. Copas con varilla reforzada y copas opacas que brindan excelente soporte, con acabado festoneado en escote y contorno.',
    detalles: [
      'Encaje floral delicado con acabado en ondas festoneadas',
      'Copas con aro y forro interior suave',
      'Estructura tipo bustier semitransparente en pretina',
      'Tirantes elásticos regulables',
      'Largo crop ideal para faldas y pantalones de tiro alto'
    ]
  },
  {
    id: 4,
    slug: 'blusa-satinada-rosa-mangas-volante',
    referencia: 'MAT-BLU-001',
    nombre: 'Blusa Satinada Rosa con Mangas de Doble Volante',
    categoria: 'Blusas',
    precio: 129990,
    imagen: 'imagenes/file-folio_7afbgGQ.jpeg',
    color: 'Rosa Empolvado',
    colorHex: '#E2A9B2',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'ESENCIAL',
    descripcion: 'Blusa femenina confeccionada en suave satén color rosa empolvado. Diseño limpio de cuello redondo con mangas cortas estructuradas en doble capa de volantes fluidos que aportan movimiento elegante.',
    detalles: [
      'Tejido satinado sedoso de caída suave',
      'Mangas en capa doble de volantes con vuelo delicado',
      'Cuello redondo clásico cerrado',
      'Corte recto relajado muy cómodo y combinable',
      'Tono rosa empolvado distintivo de Matilda'
    ]
  },
  {
    id: 5,
    slug: 'body-seamless-cuello-redondo-moka',
    referencia: 'MAT-BOD-001',
    nombre: 'Body Seamless Cuello Redondo Tono Moka',
    categoria: 'Bodys',
    precio: 119990,
    imagen: 'imagenes/file-folio_FItPMav.jpeg',
    color: 'Moka',
    colorHex: '#A08068',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'BÁSICO DE LUJO',
    descripcion: 'Body sisa sin mangas en punto seamless compresivo color camel/moka. Diseño minimalista y sofisticado con cuello redondo cerrado y acabado ultra liso de segunda piel que moldea suavemente.',
    detalles: [
      'Tejido seamless ultra suave y adaptable',
      'Cuello cerrado redondo favorecedor',
      'Ajuste ceñido ergonómico sin marcas',
      'Cierre inferior con broches a presión',
      'Tono camel moka neutro muy versátil'
    ]
  },
  {
    id: 6,
    slug: 'top-strapless-asimetrico-botones-dorados',
    referencia: 'MAT-TOP-001',
    nombre: 'Top Strapless Asimétrico con Botones Dorados',
    categoria: 'Tops',
    precio: 149990,
    imagen: 'imagenes/file-folio_FeyDfBF.jpg',
    color: 'Negro',
    colorHex: '#1A1A1A',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'EXCLUSIVO',
    descripcion: 'Top palabra de honor estructurado en crepé sastre negro. Destaca por su solapa superior asimétrica de corte geométrico y una hilera frontal de cuatro imponentes botones metálicos dorados pulidos.',
    detalles: [
      'Escote strapless con solapa asimétrica doblada',
      'Botonadura frontal ornamental con 4 maxi botones dorados',
      'Tejido crepé estructurado de alta densidad',
      'Corte entallado a la cintura',
      'Cierre invisible lateral'
    ]
  },
  {
    id: 7,
    slug: 'corset-satinado-asimetrico-maxi-lazo-rojo',
    referencia: 'MAT-COR-004',
    nombre: 'Corset Satinado Asimétrico con Maxi Lazo Rojo',
    categoria: 'Corsets',
    precio: 169990,
    imagen: 'imagenes/file-folio_GudCl6i.jpg',
    color: 'Rojo',
    colorHex: '#D91E2A',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Últimas unidades',
    destacado: true,
    badge: 'EDICIÓN ESPECIAL',
    descripcion: 'Corset de alta costura en satén rojo rubí con diseño vanguardista de un solo hombro. Luce un espectacular lazo escultórico drapeado en el hombro derecho y corsetería con costuras arquitectónicas.',
    detalles: [
      'Diseño asimétrico con hombro libre y escote corazón suave',
      'Maxi lazo ornamental con caída estructurada',
      'Costuras de varilla verticales definitorias de silueta',
      'Satén de brillo lujoso y cuerpo firme',
      'Largo a la cintura ideal para coordinar con prendas claras'
    ]
  },
  {
    id: 8,
    slug: 'bustier-clasico-negro-copas-estructuradas',
    referencia: 'MAT-COR-005',
    nombre: 'Bustier Clásico Negro con Copas Balconette',
    categoria: 'Corsets',
    precio: 139990,
    imagen: 'imagenes/file-folio_I2w8Bmv.jpg',
    color: 'Negro',
    colorHex: '#1A1A1A',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'INFALTABLE',
    descripcion: 'Bustier atemporal confeccionado en satén mate y crepé negro. Copas preformadas tipo balconette con soporte de varilla, tirantes finos satinados y diseño de paneles verticales que perfilan la silueta.',
    detalles: [
      'Copas estructuradas balconette con soporte firme',
      'Canales de varillas reforzadas para contorno limpio',
      'Tirantes finos regulables',
      'Tejido stretch que se adapta cómodamente',
      'Espalda con cierre de ganchos graduables'
    ]
  },
  {
    id: 9,
    slug: 'chaleco-sastre-negro-botones-dorados',
    referencia: 'MAT-CHA-001',
    nombre: 'Chaleco Sastre Negro con Botones Dorados Joya',
    categoria: 'Chalecos',
    precio: 149990,
    imagen: 'imagenes/file-folio_XDj4ZMw.jpg',
    color: 'Negro',
    colorHex: '#1A1A1A',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'TENDENCIA',
    descripcion: 'Chaleco de sastrería sin mangas en crepé negro premium. Cuello caja limpio, silueta estructurada con tres grandes botones redondos dorados metálicos y apertura en triángulo invertido en el bajo.',
    detalles: [
      'Corte de sastrería entallada con costuras princesa',
      'Tres maxi botones metálicos en tono dorado brillante',
      'Cuello redondo pulido sin solapa',
      'Abertura frontal inferior invertida en V',
      'Forro interior suave para máxima comodidad'
    ]
  },
  {
    id: 10,
    slug: 'chaleco-corto-bordado-artesanal-blanco',
    referencia: 'MAT-CHA-002',
    nombre: 'Chaleco Corto Bordado Artesanal Blanco',
    categoria: 'Chalecos',
    precio: 139990,
    imagen: 'imagenes/file-folio_b3AdODp.jpg',
    color: 'Blanco',
    colorHex: '#FAF8F5',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'BOHO CHIC',
    descripcion: 'Chaleco crop abierto de inspiración bohemia confeccionado en lino-algodón crudo. Presenta delicados bordados florales y ribetes en punto festón geométrico en contraste marrón avellana.',
    detalles: [
      'Frente abierto de silueta crop',
      'Bordados de flores y guirnaldas en hilo marrón',
      'Vivos decorativos en contorno y sisas',
      'Tejido natural liviano y transpirable',
      'Perfecto para lucir sobre tops básicos'
    ]
  },
  {
    id: 11,
    slug: 'body-halter-marfil-broche-dorado',
    referencia: 'MAT-BOD-002',
    nombre: 'Body Halter Marfil con Broche Metálico Dorado',
    categoria: 'Bodys',
    precio: 129990,
    imagen: 'imagenes/file-folio_bvmain1.jpg',
    color: 'Blanco',
    colorHex: '#FAF9F6',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    descripcion: 'Body blanco marfil con escote halter cruzado al cuello. Luce un drapeado central recogido por un exclusivo herraje metálico en tono dorado orgánico que eleva cualquier conjunto.',
    detalles: [
      'Escote halter con hombros totalmente al descubierto',
      'Broche central metálico dorado de acabado escultórico',
      'Pliegues drapeados con efecto estilizador sobre el pecho',
      'Tejido elástico de alta compresión y suavidad',
      'Broches inferiores a presión para fácil postura'
    ]
  },
  {
    id: 12,
    slug: 'chaleco-lino-beige-lazos-frontales',
    referencia: 'MAT-CHA-003',
    nombre: 'Chaleco Lino Beige con Lazos Frontales y Vivo Negro',
    categoria: 'Chalecos',
    precio: 149990,
    imagen: 'imagenes/file-folio_cr6SUxb.jpg',
    color: 'Beige',
    colorHex: '#E7DFD5',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'COQUETTE CHIC',
    descripcion: 'Chaleco en lino natural color arena con ribetes finos en contraste negro. Cuenta con un romántico cierre frontal mediante cuatro lazadas de cinta negra que aportan el sello coquette refinado de Matilda.',
    detalles: [
      'Cierre frontal mediante 4 lazos de cinta negra',
      'Bordes ribeteados en vivo negro a contraste',
      'Tejido de lino estructurado y fresco',
      'Costuras frontales que afinan la cintura',
      'Bajo curvo abierto muy favorecedor'
    ]
  },
  {
    id: 13,
    slug: 'camisa-crop-satinada-rosa-manga-larga',
    referencia: 'MAT-BLU-002',
    nombre: 'Camisa Crop Satinada Rosa Manga Larga',
    categoria: 'Blusas',
    precio: 159990,
    imagen: 'imagenes/file-folio_hlIkq2D.jpg',
    color: 'Rosa Empolvado',
    colorHex: '#E2A9B2',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'DISTINTIVO',
    descripcion: 'Camisa crop en satén sedoso tono rosa empolvado. Posee cuello camisero clásico estructurado, hilera de botones forrados en el mismo tejido y mangas largas con puño elegante de sastrería.',
    detalles: [
      'Silueta crop moderna a la cintura',
      'Botonadura frontal con botones forrados al tono',
      'Cuello camisero estructurado',
      'Mangas largas con puños de cierre abotonado',
      'Satén premium de tacto ultrasuave y brillo editorial'
    ]
  },
  {
    id: 14,
    slug: 'chaleco-crema-botones-dorados-caracol',
    referencia: 'MAT-CHA-004',
    nombre: 'Chaleco Crema con Botones Dorados Caracol',
    categoria: 'Chalecos',
    precio: 149990,
    imagen: 'imagenes/file-folio_ipVPYdy.jpg',
    color: 'Beige',
    colorHex: '#EAE5DB',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'TENDENCIA',
    descripcion: 'Chaleco sastre en tejido crudo crema con cuello redondo cerrado y tres singulares botones metálicos dorados en relieve marino con forma de concha marina, complementado con sutil abertura inferior.',
    detalles: [
      'Botones escultóricos con relieve de concha de mar en dorado',
      'Corte sastre estructurado sin mangas',
      'Cuello caja minimalista',
      'Abertura central en el bajo que aporta holgura y movimiento',
      'Forro interno completo de gran calidad'
    ]
  },
  {
    id: 15,
    slug: 'top-asimetrico-drapeado-un-hombro-marfil',
    referencia: 'MAT-TOP-002',
    nombre: 'Top Asimétrico Drapeado Un Hombro Marfil',
    categoria: 'Tops',
    precio: 129990,
    imagen: 'imagenes/file-folio_jIlLWHK.jpg',
    color: 'Crema',
    colorHex: '#F7F3E9',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'ROMÁNTICO',
    descripcion: 'Top en punto suave color marfil crudo con diseño de escote asimétrico de un hombro. Presenta un elaborado drapeado fruncido en diagonal sobre el pecho que cae en una delicada manga corta drapeada.',
    detalles: [
      'Escote asimétrico con hombro descubierto',
      'Fruncido diagonal de acabado fluido sobre el busto',
      'Manga drapeada caída sobre el hombro',
      'Tejido elástico de tacto sedoso y caída perfecta',
      'Silueta entallada que no pierde la forma'
    ]
  },
  {
    id: 16,
    slug: 'corset-negro-encaje-blanco-transparencias',
    referencia: 'MAT-COR-006',
    nombre: 'Corset Negro con Encaje Blanco y Transparencias',
    categoria: 'Corsets',
    precio: 169990,
    imagen: 'imagenes/file-folio_lfukYpc.jpg',
    color: 'Negro',
    colorHex: '#1A1A1A',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'ALTA COSTURA',
    descripcion: 'Espectacular corset estructurado que combina paneles laterales de tul negro translúcido con un frontal ricamente decorado con encaje bordado blanco en contraste, delineando y esculpiendo la figura.',
    detalles: [
      'Bordado floral de encaje blanco contrastante en copas y centro',
      'Laterales en tul negro semi-transparente respirable',
      'Estructura integral de ballenas que estilizan la silueta',
      'Tirantes finos negros ajustables',
      'Bajo en ángulo pronunciado estilizado'
    ]
  },
  {
    id: 17,
    slug: 'corset-strapless-negro-escote-esculpido-v',
    referencia: 'MAT-COR-007',
    nombre: 'Corset Strapless Negro con Escote Esculpido V',
    categoria: 'Corsets',
    precio: 149990,
    imagen: 'imagenes/file-folio_qoeWQOw.jpg',
    color: 'Negro',
    colorHex: '#1A1A1A',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'MODERNO',
    descripcion: 'Corset palabra de honor en crepé sastre negro con escote arquitectónico en V central reforzado. Silueta minimalista y moderna con paneles de contorno estructurados para un ajuste impecable.',
    detalles: [
      'Escote recto con abertura geométrica en V reforzada',
      'Sin tirantes con banda interna de sujeción siliconada',
      'Varillas verticales anatómicas que definen el talle',
      'Tejido crepé sastre elástico de acabado mate profundo',
      'Cierre invisible posterior'
    ]
  },
  {
    id: 18,
    slug: 'top-blanco-escote-recto-botones-joya',
    referencia: 'MAT-TOP-003',
    nombre: 'Top Blanco Escote Recto con Botones Joya',
    categoria: 'Tops',
    precio: 139990,
    imagen: 'imagenes/file-folio_se3lE44.jpg',
    color: 'Blanco',
    colorHex: '#FFFFFF',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'DELICADO',
    descripcion: 'Top de tirantes finos en piqué blanco inmaculado. Destaca por su escote cuadrado limpio, costuras princesa entalladas y botonadura frontal con cuatro refinados botones dorados con textura joya.',
    detalles: [
      'Escote cuadrado recto de inspiración clásica',
      'Cuatro botones metálicos dorados grabados tipo joya',
      'Tirantes espagueti que enmarcan los hombros',
      'Corte entallado con bajo en leve V invertida',
      'Tejido blanco estructurado de textura noble'
    ]
  },
  {
    id: 19,
    slug: 'corset-strapless-encaje-floral-cremallera',
    referencia: 'MAT-COR-008',
    nombre: 'Corset Strapless en Encaje Floral con Cremallera',
    categoria: 'Corsets',
    precio: 159990,
    imagen: 'imagenes/file-folio_vdfaR7r.jpg',
    color: 'Blanco',
    colorHex: '#FFFFFF',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'ROMÁNTICO',
    descripcion: 'Corset palabra de honor confeccionado enteramente en fino encaje floral blanco marfil sobre forro suave. Incorpora cremallera metálica frontal visible y canales de varillas que acentúan la cintura.',
    detalles: [
      'Encaje floral delicado con motivos botánicos',
      'Cremallera metálica plateada central decorativa y funcional',
      'Escote corazón suave strapless',
      'Varillas de corsetería para ajuste ceñido perfecto',
      'Bajo en pico tipo corsé victoriano modernizado'
    ]
  },
  {
    id: 20,
    slug: 'corset-moka-satinado-varillas-contraste',
    referencia: 'MAT-COR-009',
    nombre: 'Corset Moka Satinado con Varillas en Contraste',
    categoria: 'Corsets',
    precio: 159990,
    imagen: 'imagenes/file-folio_zK8WWR2.jpg',
    color: 'Moka',
    colorHex: '#9E7A68',
    tallas: ['S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'VANGUARDIA',
    descripcion: 'Corset de diseño exclusivo en satén color café moka, delineado con cintas de satén blanco en vivo contraste sobre las copas y las varillas verticales. Una pieza vanguardista y femenina.',
    detalles: [
      'Cintas de bies en satén blanco enmarcando las copas y varillas',
      'Tejido satinado moka de brillo refinado',
      'Copas balconette con aro de realce estructurado',
      'Tirantes blancos contrastantes ajustables',
      'Bajo recto a la cintura'
    ]
  },
  {
    id: 21,
    slug: 'top-halter-amarillo-espalda-abierta',
    referencia: 'CT363',
    nombre: 'Top Halter Amarillo con Espalda Abierta',
    categoria: 'Tops',
    precio: 119990,
    imagen: 'imagenes/WhatsApp Image 2026-10-07 at 10.14.05 AM (1).jpeg',
    imagenes: [
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.05 AM (1).jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.05 AM.jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.05 AM (2).jpeg'
    ],
    color: 'Amarillo',
    colorHex: '#FCE473',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-07',
    descripcion: 'Top sin mangas con cuello cerrado en tono amarillo pastel suave. Luce un diseño femenino de espalda descubierta con detalle de lazada ajustable en la cintura posterior.',
    detalles: [
      'Cuello cerrado estilo halter sin mangas',
      'Espalda descubierta con lazada posterior ajustable',
      'Silueta entallada a la cintura',
      'Tono amarillo pastel suave y luminoso',
      'Tejido estructurado de caída limpia'
    ]
  },
  {
    id: 22,
    slug: 'top-asimetrico-rosa-volantes-cascada',
    referencia: 'CT356',
    nombre: 'Top Asimétrico Rosa con Volantes en Cascada',
    categoria: 'Tops',
    precio: 149990,
    imagen: 'imagenes/WhatsApp Image 2026-10-07 at 10.14.05 AM (3).jpeg',
    imagenes: [
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.05 AM (3).jpeg'
    ],
    color: 'Rosa Empolvado',
    colorHex: '#E2A9B2',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-07',
    descripcion: 'Top corto de corte asimétrico de un solo hombro en satén rosa empolvado. Destaca por su cascada arquitectónica de volantes con volumen sobre el hombro derecho.',
    detalles: [
      'Diseño asimétrico con hombro izquierdo libre',
      'Volantes estructurados en cascada sobre hombro derecho',
      'Corte entallado tipo crop top',
      'Tono rosa empolvado característico de Matilda',
      'Cierre lateral invisible'
    ]
  },
  {
    id: 23,
    slug: 'vestido-corto-skater-plisado',
    referencia: 'V218',
    nombre: 'Vestido Corto Skater Plisado',
    categoria: 'Vestidos',
    precio: 154990,
    imagen: 'imagenes/WhatsApp Image 2026-10-07 at 10.14.06 AM (2).jpeg',
    imagenes: [
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.06 AM (2).jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.06 AM (1).jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.06 AM.jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.05 AM (4).jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.06 AM (3).jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.06 AM (4).jpeg'
    ],
    color: 'Azul Cielo',
    colorHex: '#A4C8E1',
    tallas: ['XS', 'S', 'M', 'L', 'XL'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-07',
    descripcion: 'Vestido corto estilo skater con cuerpo ceñido, escote recto limpio con tirantes finos y falda de tablas plisadas que aporta movimiento dinámico. Disponible en variantes de color azul cielo, rojo, negro y blanco.',
    detalles: [
      'Escote recto limpio con tirantes finos',
      'Falda con tablas plisadas y vuelo estructurado',
      'Espalda descubierta con cierre de cremallera visible',
      'Torso ajustado con cintura definida',
      'Disponible en azul cielo, rojo escarlata, negro y blanco'
    ]
  },
  {
    id: 24,
    slug: 'vestido-blanco-encaje-tul-plumeti',
    referencia: 'MD7008',
    nombre: 'Vestido Blanco de Encaje Corsetero y Tul Plumeti',
    categoria: 'Vestidos',
    precio: 349990,
    imagen: 'imagenes/WhatsApp Image 2026-10-07 at 10.14.07 AM (1).jpeg',
    imagenes: [
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.07 AM (1).jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.07 AM.jpeg'
    ],
    color: 'Blanco',
    colorHex: '#FAF9F6',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-07',
    descripcion: 'Vestido corto romántico en tono blanco marfil con cuerpo tipo corset en encaje bordado floral y copas con soporte. Tirantes con mini volantes y falda vaporosa en tul plumeti.',
    detalles: [
      'Cuerpo corsetero con encaje floral y varillas de soporte',
      'Tirantes decorados con mini volantes delicados',
      'Falda en tul plumeti multicapa con motas bordadas',
      'Espalda abierta con cierre invisible',
      'Diseño romántico de inspiración coquette'
    ]
  },
  {
    id: 25,
    slug: 'corset-blanco-balconette-estructurado',
    referencia: 'CT361',
    nombre: 'Corset Blanco Balconette Estructurado',
    categoria: 'Corsets',
    precio: 149990,
    imagen: 'imagenes/WhatsApp Image 2026-10-07 at 10.14.07 AM (3).jpeg',
    imagenes: [
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.07 AM (3).jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.08 AM.jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.07 AM (2).jpeg'
    ],
    color: 'Blanco',
    colorHex: '#FFFFFF',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-07',
    descripcion: 'Corset estructurado en crepé satinado blanco con copas balconette preformadas y varillas de soporte verticales. Posee bajo en pico pronunciado, cremallera dorada en la espalda y tirantes desmontables.',
    detalles: [
      'Copas balconette preformadas con aro de realce',
      'Costuras de varillas verticales que esculpen la cintura',
      'Bajo en pico pronunciado estilo corsé clásico',
      'Cremallera metálica dorada posterior en toda la espalda',
      'Tirantes regulables y desmontables (opción strapless)'
    ]
  },
  {
    id: 26,
    slug: 'vestido-corto-halter-negro-plisado',
    referencia: 'V223',
    nombre: 'Vestido Corto Halter Negro Plisado',
    categoria: 'Vestidos',
    precio: 159990,
    imagen: 'imagenes/WhatsApp Image 2026-10-07 at 10.14.08 AM (1).jpeg',
    imagenes: [
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.08 AM (1).jpeg'
    ],
    color: 'Negro',
    colorHex: '#1A1A1A',
    tallas: [],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-07',
    descripcion: 'Vestido corto en color negro con escote cuadrado alto y tirantes estilo halter. Torso entallado con costuras estilizadoras y falda corta de tablas plisadas.',
    detalles: [
      'Escote halter cuadrado con hombros al descubierto',
      'Corte ceñido al torso',
      'Falda corta plisada en tablas anchas',
      'Color negro profundo',
      'Diseño moderno y versátil'
    ]
  },
  {
    id: 27,
    slug: 'vestido-midi-negro-corsetero-foulard',
    referencia: 'V222',
    nombre: 'Vestido Midi Negro Corsetero con Foulard',
    categoria: 'Vestidos',
    precio: 219990,
    imagen: 'imagenes/WhatsApp Image 2026-10-07 at 10.14.08 AM (2).jpeg',
    imagenes: [
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.08 AM (2).jpeg',
      'imagenes/WhatsApp Image 2026-10-07 at 10.14.08 AM (3).jpeg'
    ],
    color: 'Negro',
    colorHex: '#1A1A1A',
    tallas: [],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-07',
    descripcion: 'Vestido de largo midi en crepé negro estructurado. Escote palabra de honor con corsé de varillas visibles, falda evasé de caída elegante y accesorio de foulard a juego anudado al cuello con caídas en la espalda.',
    detalles: [
      'Escote palabra de honor strapless estructurado',
      'Cuerpo corsetero con varillas de soporte expuestas',
      'Falda midi con pliegues suaves y movimiento fluido',
      'Foulard a juego anudado al cuello con caídas posteriores',
      'Espalda con panel anatómico para ajuste óptimo'
    ]
  },
  // ─── NUEVOS PRODUCTOS OCTUBRE 2026 ────────────────────────────────────────
  {
    id: 28,
    slug: 'croptop-multicolor-ct3630304131',
    referencia: 'CT3630304131',
    nombre: 'Croptop Multicolor Azul / Rosa / Amarillo / Blanco',
    categoria: 'Tops',
    precio: 119990,
    imagen: 'imagenes/CT3630304131 azul.jpeg',
    imagenes: [
      'imagenes/CT3630304131 azul.jpeg',
      'imagenes/CT3630304131 azul (2).jpeg',
      'imagenes/CT3630304131 rosado.jpeg',
      'imagenes/CT3630304131 amarillo.jpeg',
      'imagenes/CT3630304131  blanco.jpeg'
    ],
    color: 'Azul / Rosa / Amarillo / Blanco',
    colorHex: '#7BAFD4',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-23',
    descripcion: 'Croptop disponible en cuatro colores: azul, rosa, amarillo y blanco. Diseño versátil y femenino, ideal para combinar con pantalones de tiro alto o faldas. Consulta disponibilidad por color al momento de tu pedido.',
    detalles: [
      'Disponible en azul, rosa, amarillo y blanco',
      'Diseño crop top con silueta entallada',
      'Tejido cómodo y de caída limpia',
      'Ideal para combinar con faldas o pantalones de tiro alto',
      'Consulta disponibilidad del color de tu preferencia'
    ]
  },
  {
    id: 29,
    slug: 'vestido-jean-v2350908051',
    referencia: 'V2350908051',
    nombre: 'Vestido de Jean',
    categoria: 'Vestidos',
    precio: 154990,
    imagen: 'imagenes/V2350908051.jpg',
    imagenes: [
      'imagenes/V2350908051.jpg',
      'imagenes/v2350908051 azul oscuro.jpeg',
      'imagenes/v2350908051 foto acercada.jpeg'
    ],
    color: 'Azul Denim',
    colorHex: '#4A6FA5',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-23',
    descripcion: 'Vestido de jean con diseño casual y femenino. Confeccionado en denim de calidad, combina comodidad y estilo en una sola prenda perfecta para el día a día.',
    detalles: [
      'Confeccionado en denim de calidad',
      'Diseño femenino y versátil',
      'Perfecto para el uso diario',
      'Combina con tenis o sandalias',
      'Tono azul denim clásico'
    ]
  },
  {
    id: 30,
    slug: 'enterizo-largo-lunares-k7191503191',
    referencia: 'K7191503191',
    nombre: 'Enterizo Largo con Top Blanco de Lunares Negros',
    categoria: 'Enterizos',
    precio: 239990,
    imagen: 'imagenes/K7191503191.jpeg',
    imagenes: [
      'imagenes/K7191503191.jpeg',
      'imagenes/K7191503191 (2).jpeg'
    ],
    color: 'Blanco con Lunares',
    colorHex: '#FAF8F5',
    tallas: ['XS', 'S', 'M'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-23',
    descripcion: 'Enterizo largo con parte superior en top blanco de lunares negros. Un diseño elegante y atemporal que combina estampado clásico de lunares con una silueta larga favorecedora.',
    detalles: [
      'Parte superior tipo top blanco con estampado de lunares negros',
      'Silueta enterizo de largo completo',
      'Diseño femenino y elegante',
      'No disponible en talla L',
      'Ideal para ocasiones especiales y salidas nocturnas'
    ]
  },
  {
    id: 31,
    slug: 'enterizo-largo-negro-amarre-k7208708021',
    referencia: 'K7208708021',
    nombre: 'Enterizo Largo Negro con Amarre Lateral',
    categoria: 'Enterizos',
    precio: 284990,
    imagen: 'imagenes/K7208708021.jpeg',
    imagenes: [
      'imagenes/K7208708021.jpeg'
    ],
    color: 'Negro',
    colorHex: '#1A1A1A',
    tallas: ['XS', 'S', 'M', 'L', 'XL'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-23',
    descripcion: 'Enterizo largo negro con detalle de amarre lateral. Diseño sofisticado y elegante que define la silueta gracias al amarre ajustable en el lateral, disponible en todas las tallas.',
    detalles: [
      'Amarre lateral ajustable que define la silueta',
      'Color negro profundo y elegante',
      'Silueta enterizo de largo completo',
      'Disponible en todas las tallas: XS, S, M, L y XL',
      'Perfecto para eventos y ocasiones especiales'
    ]
  },
  {
    id: 32,
    slug: 'enterizo-negro-blanco-botones-dorados-k7191603197',
    referencia: 'K7191603197',
    nombre: 'Enterizo Negro con Parte Superior Blanca y Botones Dorados',
    categoria: 'Enterizos',
    precio: 259990,
    imagen: 'imagenes/K7191603197.jpeg',
    imagenes: [
      'imagenes/K7191603197.jpeg'
    ],
    color: 'Negro / Blanco',
    colorHex: '#1A1A1A',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-23',
    descripcion: 'Enterizo negro con parte superior blanca, detalles negros y botones dorados. Una combinación bicolor sofisticada que aporta distinción y elegancia, con la botonadura dorada como toque de lujo.',
    detalles: [
      'Parte superior blanca con detalles en negro',
      'Botones dorados decorativos de acabado joya',
      'Parte inferior en negro profundo',
      'Diseño bicolor sofisticado y elegante',
      'Silueta favorecedora de enterizo completo'
    ]
  },
  {
    id: 33,
    slug: 'croptop-corset-estampado-rojo-ct3600603082',
    referencia: 'CT3600603082',
    nombre: 'Croptop Tipo Corset con Busto Arrunchado y Mangas — Estampado Rojo con Puntos Blancos',
    categoria: 'Tops',
    precio: 159990,
    imagen: 'imagenes/CT3600603082.jpeg',
    imagenes: [
      'imagenes/CT3600603082.jpeg',
      'imagenes/CT3600603082 (2).jpeg',
      'imagenes/CT3600603082 (3).jpeg'
    ],
    color: 'Rojo con Puntos Blancos',
    colorHex: '#C0392B',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-23',
    descripcion: 'Croptop tipo corset con busto arrunchado y mangas en llamativo estampado rojo con puntos blancos. Diseño estructurado que realza la figura con el detalle de fruncido en el busto.',
    detalles: [
      'Busto tipo corset con efecto arrunchado que realza la figura',
      'Mangas estructuradas a juego',
      'Estampado rojo con puntos blancos vibrante',
      'Corte crop moderno y femenino',
      'Tejido con cuerpo que mantiene la forma'
    ]
  },
  {
    id: 34,
    slug: 'vestido-corto-ajustado-tirantes-k8901006191',
    referencia: 'K8901006191',
    nombre: 'Vestido Corto Ajustado de Tirantes',
    categoria: 'Vestidos',
    precio: 209990,
    imagen: 'imagenes/K8901006191 negro.jpeg',
    imagenes: [
      'imagenes/K8901006191 negro.jpeg',
      'imagenes/K8901006191 negro (2).jpeg',
      'imagenes/K8901006191 verde.jpeg'
    ],
    color: 'Negro / Verde',
    colorHex: '#1A1A1A',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-23',
    descripcion: 'Vestido corto ajustado de tirantes con silueta ceñida y favorecedora. Se muestra en diferentes vistas y colores disponibles para consulta.',
    detalles: [
      'Silueta ajustada y ceñida al cuerpo',
      'Tirantes finos estilizadores',
      'Largo corto moderno',
      'Disponible en negro y verde',
      'Perfecto para salidas nocturnas y eventos'
    ]
  },
  // ─── ACTUALIZACIÓN OCTUBRE 2026 (III) ────────────────────────────────────
  {
    id: 39,
    slug: 'vestido-corto-jean-camisero-v236060405',
    referencia: 'V236060405',
    nombre: 'Vestido Corto de Jean Camisero con Botones y Volante',
    categoria: 'Vestidos',
    precio: 159990,
    imagen: 'imagenes/v236060405.jpeg',
    imagenes: [
      'imagenes/v236060405.jpeg',
      'imagenes/v236060 claro.jpeg'
    ],
    color: 'Azul Denim / Claro',
    colorHex: '#4A6FA5',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-30',
    descripcion: 'Vestido corto de jean estilo camisero en denim azul medio. Presenta cuello tipo camisa, abertura frontal con botonadura completa, dos bolsillos al pecho y falda corta con volante inferior que aporta movimiento.',
    detalles: [
      'Cuello tipo camisa estructurado',
      'Botonadura frontal completa en tono latón',
      'Dos bolsillos superiores al pecho',
      'Falda corta con volante inferior costurado',
      'Denim azul medio de calidad con acabado clásico'
    ]
  },
  // ─── ACTUALIZACIÓN OCTUBRE 2026 (II) ─────────────────────────────────────
  {
    id: 35,
    slug: 'vestido-corto-blanco-fruncido-k720060608',
    referencia: 'K720060608',
    nombre: 'Vestido Corto Blanco con Fruncido en el Busto y Falda Asimétrica',
    categoria: 'Vestidos',
    precio: 219990,
    imagen: 'imagenes/k720060608.jpeg',
    imagenes: [
      'imagenes/k720060608.jpeg',
      'imagenes/k720060608 (2).jpeg'
    ],
    color: 'Blanco',
    colorHex: '#FFFFFF',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-30',
    descripcion: 'Vestido corto de tirantes finos en tejido semitransparente blanco. Busto fruncido con detalle de nudo central y falda asimétrica con caída desigual que aporta movimiento y elegancia.',
    detalles: [
      'Busto fruncido con nudo central decorativo',
      'Tirantes espagueti finos ajustables',
      'Falda asimétrica con caída de puntas irregulares',
      'Tejido liviano semitransparente con brillo sutil',
      'Diseño fresco y femenino ideal para ocasiones especiales'
    ]
  },
  {
    id: 36,
    slug: 'vestido-corto-denim-volantes-v23009080',
    referencia: 'V23009080',
    nombre: 'Vestido Corto de Jean con Cuerpo Estructurado y Falda con Volantes',
    categoria: 'Vestidos',
    precio: 169000,
    imagen: 'imagenes/v23009080.jpeg',
    imagenes: [
      'imagenes/v23009080.jpeg'
    ],
    color: 'Azul Denim',
    colorHex: '#4A6FA5',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-30',
    descripcion: 'Vestido corto en denim azul oscuro con cuerpo estructurado y escote cuadrado con tirantes anchos tipo tirilla. Falda con dos capas de volantes en denim que aportan volumen y movimiento.',
    detalles: [
      'Cuerpo estructurado con escote cuadrado',
      'Tirantes anchos tipo tirilla en denim',
      'Falda con capas de volantes en denim costurado',
      'Denim de calidad con acabado clásico azul oscuro',
      'Diseño juvenil y versátil para el día a día'
    ]
  },
  {
    id: 37,
    slug: 'vestido-midi-verde-menta-fruncido-cd22040050',
    referencia: 'CD22040050',
    nombre: 'Vestido Midi Verde Menta Ajustado con Fruncido y Nudo en el Busto',
    categoria: 'Vestidos',
    precio: 319990,
    imagen: 'imagenes/CD22040050.jpeg',
    imagenes: [
      'imagenes/CD22040050.jpeg'
    ],
    color: 'Verde Menta',
    colorHex: '#A8D8C8',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-30',
    descripcion: 'Vestido midi ceñido en tono verde menta pastel. El cuerpo presenta un escote corazón con efecto de nudo torcido en el busto y fruncido vertical en toda la falda que moldea la silueta de forma favorecedora.',
    detalles: [
      'Escote corazón con detalle de nudo torcido en el busto',
      'Fruncido vertical en toda la longitud del vestido',
      'Tirantes espagueti finos regulables',
      'Tejido stretch de caída suave en tono verde menta',
      'Largo midi que estiliza la figura'
    ]
  },
  {
    id: 38,
    slug: 'vestido-corto-rosa-fruncido-lateral-k60722',
    referencia: 'K60722',
    nombre: 'Vestido Corto Rosa Ajustado con Fruncido Lateral y Abertura',
    categoria: 'Vestidos',
    precio: 249990,
    imagen: 'imagenes/k60722.jpeg',
    imagenes: [
      'imagenes/k60722.jpeg'
    ],
    color: 'Rosa',
    colorHex: '#E8A0A8',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-10-30',
    descripcion: 'Vestido corto ceñido en tono rosa suave con tirantes espagueti plateados de cadena fina. Presenta fruncido lateral que moldea la silueta y abertura en el bajo que aporta sensualidad y movimiento.',
    detalles: [
      'Tirantes espagueti de cadena fina plateada',
      'Fruncido lateral que define y estiliza la silueta',
      'Abertura lateral en el bajo',
      'Tejido stretch suave en tono rosa empolvado',
      'Diseño elegante ideal para eventos y noches especiales'
    ]
  },
  // ─── ACTUALIZACIÓN NOVIEMBRE 2026 ────────────────────────────────────────
  {
    id: 40,
    slug: 'top-bicolor-blanco-azul-11989',
    referencia: '11989',
    nombre: 'Top Bicolor Disponible en Blanco y Azul',
    categoria: 'Tops',
    precio: 199990,
    imagen: 'imagenes/11989  blanco .jpeg',
    imagenes: [
      'imagenes/11989  blanco .jpeg',
      'imagenes/11989 azul .jpeg'
    ],
    color: 'Blanco / Azul',
    colorHex: '#FFFFFF',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-06',
    descripcion: 'Top disponible en dos colores: blanco y azul. Diseño femenino y versátil con acabado limpio y silueta favorecedor. Consulta disponibilidad del color de tu preferencia al momento de tu pedido.',
    detalles: [
      'Disponible en color blanco y azul',
      'Diseño de silueta femenina y entallada',
      'Tejido de caída suave y confortable',
      'Ideal para combinar con pantalones o faldas',
      'Consulta disponibilidad del color de tu preferencia'
    ]
  },
  {
    id: 41,
    slug: 'top-multicolor-negro-rosado-12347',
    referencia: '12347',
    nombre: 'Top Multicolor Negro y Rosado con Detalle en Espalda',
    categoria: 'Tops',
    precio: 149990,
    imagen: 'imagenes/12347 negro .jpeg',
    imagenes: [
      'imagenes/12347 negro .jpeg',
      'imagenes/12347 rosado .jpeg',
      'imagenes/12347 rosado espalda.jpeg'
    ],
    color: 'Negro / Rosado',
    colorHex: '#1A1A1A',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-06',
    descripcion: 'Top disponible en negro y rosado con detalle en la espalda. Diseño moderno y femenino con acabados cuidados. Se incluyen vistas frontal y posterior del color rosado para apreciar el detalle trasero.',
    detalles: [
      'Disponible en color negro y rosado',
      'Vista frontal y posterior del color rosado',
      'Detalle decorativo en la espalda',
      'Silueta entallada y favorecedora',
      'Consulta disponibilidad del color de tu preferencia'
    ]
  },
  {
    id: 42,
    slug: 'top-bicolor-negro-rojo-bd022',
    referencia: 'BD022',
    nombre: 'Top Disponible en Negro y Rojo',
    categoria: 'Tops',
    precio: 119990,
    imagen: 'imagenes/BD022 negro.jpeg',
    imagenes: [
      'imagenes/BD022 negro.jpeg',
      'imagenes/BD022 rojo.jpeg',
      'imagenes/BD022 rojo (2).jpeg'
    ],
    color: 'Negro / Rojo',
    colorHex: '#1A1A1A',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-06',
    descripcion: 'Top disponible en negro y rojo con dos vistas del color rojo para apreciar el diseño completo. Prenda versátil y femenina perfecta para múltiples ocasiones.',
    detalles: [
      'Disponible en color negro y rojo',
      'Dos vistas del color rojo para mejor apreciación',
      'Diseño versátil y femenino',
      'Tejido cómodo y de buena caída',
      'Consulta disponibilidad del color de tu preferencia'
    ]
  },
  {
    id: 43,
    slug: 'top-multicolor-blanco-dorado-negro-ct370062',
    referencia: 'CT370062',
    nombre: 'Top Multicolor Blanco, Dorado y Negro con Vista Espalda',
    categoria: 'Tops',
    precio: 99990,
    imagen: 'imagenes/ct370062 blanco .jpeg',
    imagenes: [
      'imagenes/ct370062 blanco .jpeg',
      'imagenes/ct370062 blanco espalda .jpeg',
      'imagenes/ct370062 dorado .jpeg',
      'imagenes/ct370062 negro .jpeg'
    ],
    color: 'Blanco / Dorado / Negro',
    colorHex: '#FFFFFF',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-06',
    descripcion: 'Top disponible en tres colores: blanco, dorado y negro, con vista frontal y posterior del color blanco. Diseño femenino con detalle en la espalda visible en las fotografías.',
    detalles: [
      'Disponible en blanco, dorado y negro',
      'Vista frontal y posterior del color blanco',
      'Detalle en la espalda visible en galería',
      'Tres opciones de color para elegir',
      'Consulta disponibilidad del color de tu preferencia'
    ]
  },
  {
    id: 44,
    slug: 'conjunto-multicolor-amarillo-negro-rojo-k607380',
    referencia: 'K607380',
    nombre: 'Conjunto Multicolor Amarillo, Negro y Rojo con Vista Espalda',
    categoria: 'Conjuntos',
    precio: 269990,
    imagen: 'imagenes/k607380 amarillo .jpeg',
    imagenes: [
      'imagenes/k607380 amarillo .jpeg',
      'imagenes/k607380 negro .jpeg',
      'imagenes/k607380 negro espalda.jpeg',
      'imagenes/k607380 rojo.jpg',
      'imagenes/k607380 rojo espalda.jpg'
    ],
    color: 'Amarillo / Negro / Rojo',
    colorHex: '#F4D03F',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-06',
    descripcion: 'Conjunto disponible en amarillo, negro y rojo, con vistas frontales y posteriores del negro y el rojo para apreciar el diseño completo. Prendas coordinadas con diseño femenino y versátil.',
    detalles: [
      'Disponible en amarillo, negro y rojo',
      'Vistas frontal y posterior de negro y rojo',
      'Diseño de conjunto coordinado',
      'Prenda femenina y versátil',
      'Consulta disponibilidad del color de tu preferencia'
    ]
  },
  {
    id: 45,
    slug: 'top-vino-tinto-k618930',
    referencia: 'K618930',
    nombre: 'Top Vino Tinto con Vista Frontal y Posterior',
    categoria: 'Tops',
    precio: 269990,
    imagen: 'imagenes/k618930.jpeg',
    imagenes: [
      'imagenes/k618930.jpeg',
      'imagenes/k618930 espalda.jpeg'
    ],
    color: 'Vino Tinto',
    colorHex: '#722F37',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-06',
    descripcion: 'Top en color vino tinto con vistas frontal y posterior para apreciar el diseño completo de la prenda. Tono oscuro y elegante que se adapta a múltiples ocasiones.',
    detalles: [
      'Color vino tinto profundo y elegante',
      'Vista frontal y posterior de la prenda',
      'Diseño con detalle en la espalda',
      'Disponible en tallas XS, S, M y L',
      'Consulta disponibilidad por WhatsApp'
    ]
  },
  {
    id: 46,
    slug: 'top-bicolor-blanco-rosado-v234090',
    referencia: 'V234090',
    nombre: 'Top Bicolor Blanco y Rosado con Vista Espalda',
    categoria: 'Tops',
    precio: 174990,
    imagen: 'imagenes/v234090  blanco .jpeg',
    imagenes: [
      'imagenes/v234090  blanco .jpeg',
      'imagenes/v234090 rosado .jpeg',
      'imagenes/v234090 rosado espalda .jpeg'
    ],
    color: 'Blanco / Rosado',
    colorHex: '#FAF9F6',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-06',
    descripcion: 'Top disponible en blanco y rosado, con vistas frontal y posterior del color rosado para apreciar el detalle en la espalda. Diseño femenino y elegante, perfecto para múltiples looks.',
    detalles: [
      'Disponible en color blanco y rosado',
      'Vista frontal y posterior del color rosado',
      'Detalle en la espalda visible en galería',
      'Diseño femenino de silueta favorecedora',
      'Consulta disponibilidad del color de tu preferencia'
    ]
  }
,
  // ─── ACTUALIZACIÓN NOVIEMBRE 2026 (II) ───────────────────────────────────
  {
    id: 47,
    slug: 'top-halter-0650608',
    referencia: '0650608',
    nombre: 'Top Halter con Detalle Frontal',
    categoria: 'Tops',
    precio: 169990,
    imagen: 'imagenes/0650608.jpeg',
    imagenes: [
      'imagenes/0650608.jpeg'
    ],
    color: 'Disponible',
    colorHex: '#A0A0A0',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-18',
    descripcion: 'Top de diseño elegante con detalle frontal y silueta favorecedora. Prenda versátil ideal para múltiples ocasiones. Consulta disponibilidad de colores y tallas al momento de tu pedido.',
    detalles: [
      'Diseño femenino con detalle frontal',
      'Silueta entallada y favorecedora',
      'Tejido de caída suave',
      'Ideal para combinar con pantalones o faldas de tiro alto',
      'Consulta disponibilidad por WhatsApp'
    ]
  },
  {
    id: 48,
    slug: 'top-1249403',
    referencia: '1249403',
    nombre: 'Top Femenino con Detalle en Escote',
    categoria: 'Tops',
    precio: 129990,
    imagen: 'imagenes/1249403.jpeg',
    imagenes: [
      'imagenes/1249403.jpeg',
      'imagenes/1249403 (2).jpeg'
    ],
    color: 'Disponible',
    colorHex: '#A0A0A0',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-18',
    descripcion: 'Top femenino con detalle en el escote y silueta moderna. Dos fotografías permiten apreciar el diseño desde diferentes ángulos. Consulta disponibilidad al momento de tu pedido.',
    detalles: [
      'Diseño femenino con detalle en el escote',
      'Silueta moderna y entallada',
      'Tejido de buena caída',
      'Galería con dos vistas de la prenda',
      'Consulta disponibilidad por WhatsApp'
    ]
  },
  {
    id: 49,
    slug: 'top-b173030',
    referencia: 'B173030',
    nombre: 'Top Elegante de Silueta Definida',
    categoria: 'Tops',
    precio: 129990,
    imagen: 'imagenes/B173030.jpeg',
    imagenes: [
      'imagenes/B173030.jpeg'
    ],
    color: 'Disponible',
    colorHex: '#A0A0A0',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: false,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-18',
    descripcion: 'Top de diseño elegante con silueta definida y acabados cuidados. Prenda femenina y versátil perfecta para múltiples looks. Consulta disponibilidad de tallas al momento de tu pedido.',
    detalles: [
      'Diseño elegante con silueta definida',
      'Acabados cuidados y femeninos',
      'Tejido de caída suave',
      'Prenda versátil para múltiples looks',
      'Consulta disponibilidad por WhatsApp'
    ]
  },
  {
    id: 50,
    slug: 'top-bicolor-blanco-negro-e180032',
    referencia: 'E180032',
    nombre: 'Top Disponible en Blanco y Negro',
    categoria: 'Tops',
    precio: 189990,
    imagen: 'imagenes/E180032 blanco.jpeg',
    imagenes: [
      'imagenes/E180032 blanco.jpeg',
      'imagenes/E180032 negro.jpeg'
    ],
    color: 'Blanco / Negro',
    colorHex: '#FFFFFF',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-18',
    descripcion: 'Top disponible en dos colores: blanco y negro. Ambas variantes se muestran en la galería para que puedas apreciar el diseño en cada tono. Consulta disponibilidad del color de tu preferencia al momento del pedido.',
    detalles: [
      'Disponible en color blanco y negro',
      'Galería con fotografía de cada variante de color',
      'Diseño femenino y de silueta favorecedora',
      'Tejido de caída suave y confortable',
      'Consulta disponibilidad del color de tu preferencia'
    ]
  },
  {
    id: 51,
    slug: 'top-k619890',
    referencia: 'K619890',
    nombre: 'Top con Vista Frontal y Posterior',
    categoria: 'Tops',
    precio: 194990,
    imagen: 'imagenes/k619890.jpeg',
    imagenes: [
      'imagenes/k619890.jpeg',
      'imagenes/k619890 (2).jpeg'
    ],
    color: 'Disponible',
    colorHex: '#A0A0A0',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-18',
    descripcion: 'Top femenino con galería que incluye vista frontal y adicional para apreciar el diseño completo de la prenda. Silueta favorecida y acabados de calidad. Consulta disponibilidad al momento de tu pedido.',
    detalles: [
      'Galería con dos vistas de la prenda',
      'Diseño femenino y de silueta favorecedora',
      'Acabados de calidad',
      'Tejido cómodo y de caída suave',
      'Consulta disponibilidad por WhatsApp'
    ]
  },
  {
    id: 52,
    slug: 'conjunto-bicolor-amarillo-marron-k620720',
    referencia: 'K620720',
    nombre: 'Conjunto Disponible en Amarillo y Marrón',
    categoria: 'Conjuntos',
    precio: 289990,
    imagen: 'imagenes/k620720 amarillo.jpeg',
    imagenes: [
      'imagenes/k620720 amarillo.jpeg',
      'imagenes/k620720 amarillo (2).jpeg',
      'imagenes/k620720 marron.jpeg',
      'imagenes/k620720 marron (2).jpeg'
    ],
    color: 'Amarillo / Marrón',
    colorHex: '#F4D03F',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Disponible',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-11-18',
    descripcion: 'Conjunto disponible en dos colores: amarillo y marrón. La galería incluye dos fotografías de cada variante para que puedas apreciar el diseño y los tonos con detalle. Consulta disponibilidad del color de tu preferencia.',
    detalles: [
      'Disponible en color amarillo y marrón',
      'Dos fotografías de cada variante de color en galería',
      'Diseño de conjunto coordinado femenino',
      'Prenda versátil y elegante',
      'Consulta disponibilidad del color de tu preferencia'
    ]
  },
  // ─── ACTUALIZACIÓN DICIEMBRE 2026 ────────────────────────────────────────
  {
    id: 53,
    slug: 'vestido-corto-tul-lentejuelas-espalda-cordones-cd2191008',
    referencia: 'CD2191008',
    nombre: 'Vestido Corto en Tul con Lentejuelas y Espalda de Cordones',
    categoria: 'Vestidos',
    precio: 329990,
    imagen: 'imagenes/CD2191008.jpeg',
    imagenes: [
      'imagenes/CD2191008.jpeg',
      'imagenes/CD2191008 espada.jpeg',
      'imagenes/CD2191008 cortada.jpeg',
      'imagenes/CD2191008 rosado.jpeg',
      'imagenes/CD2191008 rosado espalda.jpeg'
    ],
    color: 'Azul Oscuro / Rosado',
    colorHex: '#1B2A4A',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-07',
    descripcion: 'Vestido corto de fiesta en tul bordado con lentejuelas brillantes, disponible en azul oscuro y rosado. Cuenta con cuerpo tipo bustier de escote corazón, tirantes finos y espalda descubierta con lazada cruzada tipo corsé y falda evasé con vuelo.',
    detalles: [
      'Disponible en azul oscuro y rosado',
      'Tejido en tul ligero con lentejuelas brillantes',
      'Cuerpo estructurado tipo bustier con escote corazón',
      'Espalda descubierta con tirantes cruzados y cordones ajustables',
      'Falda corta evasé con caída fluida'
    ]
  },
  {
    id: 54,
    slug: 'vestido-corto-strapless-lentejuelas-verde-claro-cd22156080',
    referencia: 'CD22156080',
    nombre: 'Vestido Corto Strapless de Lentejuelas con Drapeado Lateral',
    categoria: 'Vestidos',
    precio: 359990,
    imagen: 'imagenes/CD22156080.jpeg',
    imagenes: [
      'imagenes/CD22156080.jpeg',
      'imagenes/CD22156080 espalda.jpeg'
    ],
    color: 'Verde Claro',
    colorHex: '#9CC5B0',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-07',
    descripcion: 'Vestido corto strapless en tono verde claro recubierto de lentejuelas luminosas. Presenta escote recto limpio, silueta ceñida con fruncido horizontal favorecedor y detalle lateral en cascada fluida, con espalda descubierta recta.',
    detalles: [
      'Escote strapless recto sin tirantes',
      'Acabado integral en lentejuelas tono verde claro',
      'Silueta ceñida con drapeado horizontal que estiliza',
      'Detalle lateral en caída tipo cascada',
      'Vistas frontal y posterior incluidas en galería'
    ]
  },
  {
    id: 55,
    slug: 'vestido-largo-satinado-asimetrico-un-hombro-d126710',
    referencia: 'D126710',
    nombre: 'Vestido Largo Satinado Asimétrico de Un Hombro con Abertura',
    categoria: 'Vestidos',
    precio: 249990,
    imagen: 'imagenes/D126710.jpeg',
    imagenes: [
      'imagenes/D126710.jpeg',
      'imagenes/D126710 espalda.jpeg',
      'imagenes/D126710 cortada.jpeg'
    ],
    color: 'Azul Grisáceo',
    colorHex: '#6B849E',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-07',
    descripcion: 'Vestido largo de gala en satén fluido color azul grisáceo. Luce escote asimétrico de un solo hombro con pliegues drapeados en el torso y la cintura, falda cruzada con abertura frontal alta en la pierna y cierre posterior con cremallera invisible.',
    detalles: [
      'Tejido satinado de brillo elegante en tono azul grisáceo',
      'Escote asimétrico de un hombro con drapeado suave',
      'Cintura entallada con pliegues estilizados',
      'Falda larga tipo envolvente con abertura frontal',
      'Cremallera central invisible en la espalda'
    ]
  },
  {
    id: 56,
    slug: 'vestido-largo-rojo-hombros-caidos-drapeado-d130990',
    referencia: 'D130990',
    nombre: 'Vestido Largo Rojo Escote Hombros Caídos con Drapeado',
    categoria: 'Vestidos',
    precio: 290000,
    imagen: 'imagenes/D130990,.jpeg',
    imagenes: [
      'imagenes/D130990,.jpeg',
      'imagenes/D130990.jpeg',
      'imagenes/D130990 espalda.jpeg'
    ],
    color: 'Rojo',
    colorHex: '#B81D2A',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-07',
    descripcion: 'Vestido largo de noche en color rojo intenso con escote corazón y tiras de hombros caídos que se unen en la espalda con elástico fruncido. Presenta drapeado diagonal en cintura y cadera que estiliza la silueta, falda larga entallada y cremallera posterior.',
    detalles: [
      'Escote corazón con diseño off-shoulder de hombros caídos',
      'Banda posterior fruncida en espalda semiabierta',
      'Drapeado diagonal en cintura y cadera',
      'Falda larga de corte estilizado hasta el piso',
      'Cierre posterior con cremallera oculta'
    ]
  },
  {
    id: 57,
    slug: 'vestido-largo-vino-tinto-brillo-fruncido-d1223105',
    referencia: 'D1223105',
    nombre: 'Vestido Largo Vino Tinto con Brillo Sutil, Fruncido y Espalda Cruzada',
    categoria: 'Vestidos',
    precio: 229990,
    imagen: 'imagenes/D1223105 ..jpeg',
    imagenes: [
      'imagenes/D1223105 ..jpeg',
      'imagenes/D1223105.jpeg',
      'imagenes/D1223105 espalda.jpeg'
    ],
    color: 'Vino Tinto',
    colorHex: '#722F37',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-07',
    descripcion: 'Vestido largo en tono vino tinto con tejido de destellos sutiles. Presenta escote recto con tirantes finos que cruzan en una espalda descubierta con amarre de cordones, cuerpo fruncido en cintura y cadera, y abertura alta en la pierna.',
    detalles: [
      'Tejido en tono vino tinto con sutil acabado brillante',
      'Escote recto con tirantes finos',
      'Espalda descubierta con tiras cruzadas ajustables',
      'Fruncido lateral y en cadera que moldea la figura',
      'Falda larga con abertura frontal alta en pierna'
    ]
  },
  {
    id: 58,
    slug: 'vestido-corto-amarillo-un-hombro-volantes-d1295808',
    referencia: 'D1295808',
    nombre: 'Vestido Corto Amarillo Asimétrico de Un Hombro con Doble Volante',
    categoria: 'Vestidos',
    precio: 189990,
    imagen: 'imagenes/D1295808.jpeg',
    imagenes: [
      'imagenes/D1295808.jpeg',
      'imagenes/D1295808 espalda.jpeg',
      'imagenes/D1295808  cortado.jpeg',
      'imagenes/D1295808 espalda cortado.jpeg'
    ],
    color: 'Amarillo',
    colorHex: '#F4E285',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-07',
    descripcion: 'Vestido corto en tono amarillo pastel con diseño asimétrico de un hombro y nudo torcido central en el busto. Incorpora cuerpo entallado con fruncido en la cadera y falda corta vaporosa de doble volante.',
    detalles: [
      'Diseño asimétrico de un solo hombro con nudo en el busto',
      'Cuerpo entallado con fruncido suave en cintura y cadera',
      'Falda corta en doble capa de volantes fluidos',
      'Tono amarillo suave luminoso',
      'Galería completa con vistas frontal, posterior y detalles'
    ]
  },
  {
    id: 59,
    slug: 'vestido-largo-rosa-palo-encaje-satin-d1310105',
    referencia: 'D1310105',
    nombre: 'Vestido Largo Rosa Palo con Cuerpo de Encaje y Falda Satinada',
    categoria: 'Vestidos',
    precio: 290000,
    imagen: 'imagenes/D1310105.jpeg',
    imagenes: [
      'imagenes/D1310105.jpeg',
      'imagenes/D1310105 espalda.jpeg',
      'imagenes/D1310105 cortado.jpeg',
      'imagenes/D1310105 espalda cortado.jpeg'
    ],
    color: 'Rosa Palo',
    colorHex: '#D49B97',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-07',
    descripcion: 'Vestido largo elegante en tono rosa palo que combina cuerpo superior en encaje floral bordado con lentejuelas sutiles y tirantes espagueti regulables, junto a una falda larga satinada de pretina drapeada y cierre posterior con cremallera.',
    detalles: [
      'Cuerpo en encaje floral con sutiles lentejuelas al tono',
      'Escote recto con tirantes finos regulables',
      'Pretina drapeada en satén que enmarca la cintura',
      'Falda larga de satén con caída fluida y estilizada',
      'Cremallera central posterior'
    ]
  },
  {
    id: 60,
    slug: 'vestido-largo-negro-strapless-malla-foulard-d13121050',
    referencia: 'D13121050',
    nombre: 'Vestido Largo Negro Strapless con Panel Translúcido y Foulard',
    categoria: 'Vestidos',
    precio: 290000,
    imagen: 'imagenes/D13121050.jpeg',
    imagenes: [
      'imagenes/D13121050.jpeg',
      'imagenes/D13121050 espalda.jpeg'
    ],
    color: 'Negro',
    colorHex: '#1A1A1A',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-07',
    descripcion: 'Vestido largo de noche en color negro con escote strapless de nudo frontal torcido y panel de malla semitransparente en el abdomen. Incluye foulard negro al cuello con caídas largas por la espalda y falda fluida hasta el piso.',
    detalles: [
      'Escote strapless con busto drapeado y nudo central',
      'Panel de malla negra semitransparente en cintura',
      'Accesorio de foulard negro al cuello con caída posterior',
      'Falda larga plisada de movimiento fluido',
      'Vistas frontal y posterior incluidas en galería'
    ]
  },
  {
    id: 61,
    slug: 'vestido-corto-halter-estructurado-v22406212',
    referencia: 'V22406212',
    nombre: 'Vestido Corto Halter Escote Corazón con Costuras Estructuradas',
    categoria: 'Vestidos',
    precio: 179990,
    imagen: 'imagenes/V22406212 blanco.jpeg',
    imagenes: [
      'imagenes/V22406212 blanco.jpeg',
      'imagenes/V22406212 blanco espada.jpeg',
      'imagenes/V22406212 blanco zoom.jpeg',
      'imagenes/V22406212 negro.jpeg',
      'imagenes/V22406212 rojo.jpeg'
    ],
    color: 'Blanco / Negro / Rojo',
    colorHex: '#FAF8F5',
    tallas: ['XS', 'S', 'M', 'L'],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-07',
    descripcion: 'Vestido corto de corte skater estructurado disponible en blanco, negro y rojo. Presenta escote corazón con tirantes halter al cuello, costuras verticales tipo corsetería que definen la silueta, falda evasé con vuelo y cremallera posterior.',
    detalles: [
      'Disponible en variantes de color blanco, negro y rojo',
      'Escote corazón con diseño halter al cuello',
      'Costuras verticales de corsetería que perfilan la cintura',
      'Falda corta evasé estructurada con vuelo',
      'Galería con vistas frontal, posterior, acercamiento y variantes de color'
    ]
  },
  // ─── ACTUALIZACIÓN DICIEMBRE 2026 (II) ────────────────────────────────────
  {
    id: 62,
    slug: 'bermuda-denim-azul-2060306',
    referencia: '2060306',
    nombre: 'Bermuda de Jean Azul Lavado',
    categoria: 'Bermudas',
    precio: 144990,
    imagen: 'imagenes/2060306.png',
    imagenes: [
      'imagenes/2060306.png',
      'imagenes/2060306 frente completa.png',
      'imagenes/2060306 espalda.png',
      'imagenes/2060306 espalda completa.png'
    ],
    color: 'Azul Denim',
    colorHex: '#4A6FA5',
    tallas: [],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-16',
    descripcion: 'Bermuda de jean en tono azul denim con lavado clásico. Diseño de tiro medio-alto con cinco bolsillos funcionales, cierre frontal con botón metálico y corte recto relajado hasta por encima de la rodilla. Galería con vistas de detalle y cuerpo completo frontal y posterior.',
    detalles: [
      'Denim azul medio con lavado clásico',
      'Diseño de cinco bolsillos con trabillas en pretina',
      'Corte recto relajado largo bermuda',
      'Vistas frontal, posterior y de cuerpo completo en galería',
      'Consulta tallas y disponibilidad por WhatsApp'
    ]
  },
  {
    id: 63,
    slug: 'top-halter-satinado-drapeado-b1730304',
    referencia: 'B1730304',
    nombre: 'Top Halter Satinado Drapeado Blanco, Dorado y Negro',
    categoria: 'Tops',
    precio: 129990,
    imagen: 'imagenes/B1730304  blanco.png',
    imagenes: [
      'imagenes/B1730304  blanco.png',
      'imagenes/B1730304  blanco espalda.png',
      'imagenes/B1730304  dorado.png',
      'imagenes/B1730304  negro.png'
    ],
    color: 'Blanco / Dorado / Negro',
    colorHex: '#FFFFFF',
    tallas: [],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-16',
    descripcion: 'Top halter en satén fluido con escote drapeado tipo cascada y espalda descubierta con pretina posterior fruncida. Disponible en tres variantes de color: blanco, dorado y negro. Consulta disponibilidad de tallas y color al momento de tu pedido.',
    detalles: [
      'Disponible en blanco, dorado y negro',
      'Tejido satinado suave con caída fluida',
      'Escote halter con drapeado frontal en cascada',
      'Espalda descubierta con banda inferior fruncida',
      'Consulta tallas y disponibilidad por WhatsApp'
    ]
  },
  {
    id: 64,
    slug: 'blusa-lencera-satinada-encaje-asimetrica-b17203190',
    referencia: 'B17203190',
    nombre: 'Blusa Lencera Satinada con Encaje y Bajo Asimétrico',
    categoria: 'Blusas',
    precio: 159990,
    imagen: 'imagenes/B17203190.png',
    imagenes: [
      'imagenes/B17203190.png',
      'imagenes/B17203190 blanca.png',
      'imagenes/B17203190 segunda.png'
    ],
    color: 'Negro / Blanco',
    colorHex: '#1A1A1A',
    tallas: [],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-16',
    descripcion: 'Blusa estilo lencero en satén fluido de tirantes finos con delicados insertos de encaje floral negro en escote, corte imperio y ruedo asimétrico en diagonal. Disponible en negro y blanco con encaje negro en contraste.',
    detalles: [
      'Disponible en negro y blanco con encaje negro',
      'Tejido satinado suave con tirantes espagueti',
      'Detalles de encaje floral en escote, busto y bajo',
      'Ruedo asimétrico estilizador con caída lateral',
      'Consulta tallas y disponibilidad por WhatsApp'
    ]
  },
  {
    id: 65,
    slug: 'top-strapless-peplum-foulard-ct3710621231',
    referencia: 'CT3710621231',
    nombre: 'Top Strapless Peplum con Foulard Negro y Rojo',
    categoria: 'Tops',
    precio: 154990,
    imagen: 'imagenes/CT37106212  negro.png',
    imagenes: [
      'imagenes/CT37106212  negro.png',
      'imagenes/CT37106212 rojo.png',
      'imagenes/CT37106212  rojo espalda.png'
    ],
    color: 'Negro / Rojo',
    colorHex: '#1A1A1A',
    tallas: [],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-16',
    descripcion: 'Top strapless estructurado con escote corazón suave, silueta entallada con bajo peplum de vuelo sutil y accesorio de foulard al cuello con tiras largas en la espalda. Disponible en variantes de color negro y rojo.',
    detalles: [
      'Disponible en color negro y rojo',
      'Escote strapless corazón con pinzas estructuradas',
      'Bajo estilo peplum con abertura posterior',
      'Incluye foulard al cuello con caídas largas en espalda',
      'Consulta tallas y disponibilidad por WhatsApp'
    ]
  },
  {
    id: 66,
    slug: 'corset-strapless-satinado-ct3640621151',
    referencia: 'CT3640621151',
    nombre: 'Corset Strapless Satinado Blanco, Dorado y Rosado',
    categoria: 'Corsets',
    precio: 149990,
    imagen: 'imagenes/CT36406211 blanco.png',
    imagenes: [
      'imagenes/CT36406211 blanco.png',
      'imagenes/CT36406211 dorado.png',
      'imagenes/CT36406211 rosado.png'
    ],
    color: 'Blanco / Dorado / Rosado',
    colorHex: '#FFFFFF',
    tallas: [],
    disponibilidad: 'Consultar disponibilidad',
    destacado: true,
    badge: 'NUEVA COLECCIÓN',
    fechaCarga: '2026-12-16',
    descripcion: 'Corset palabra de honor en satén luminoso con escote corazón suave y costuras verticales de corsetería que definen y estilizan la cintura. Disponible en tres tonos elegantes: blanco, dorado y rosado.',
    detalles: [
      'Disponible en blanco, dorado y rosado',
      'Tejido satinado de brillo elegante',
      'Escote strapless corazón estructurado',
      'Costuras verticales tipo corsetería que definen la silueta',
      'Consulta tallas y disponibilidad por WhatsApp'
    ]
  }
];



