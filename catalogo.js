// Número de WhatsApp de Mates Campestre (se limpia automáticamente dejando solo dígitos)
const WHATSAPP_NUMBER_RAW = "5493454398689";
const WHATSAPP_NUMBER = WHATSAPP_NUMBER_RAW.replace(/\D/g, "");

// Pegá acá las filas que copies directamente de tu planilla (con o sin encabezados)
// Columnas esperadas: id | categoria | nombre | estado | demora | precio | imagenes | detalle | descripcionLarga | precioAnterior (opcional)
const DATOS_PLANILLA_TSV = `
  coquito	Mate Criollo	Mate Coquito	stock	Entrega inmediata	$22,000.00	img/mate-coquito-1.jpg | img/mate-coquito-2.jpg	Calabaza pulida con Base de Cuero Crudo.
mate-galleta	Mate Criollo	Mate Galleta	stock	Entrega inmediata	$26,000.00	img/galleta-1.jpg | img/galleta-2.jpg	Calabaza pulida con Base de Cuero Crudo con sol Argentino.
torp-ref	Mate Torpedo	Torpedo con Refuerzo de Alpaca	stock	Entrega inmediata	$52,000	img/tor-re-1.jpg |img/tor-re-2.jpg |img/tor-re-3.jpg	Refuerzo de base, como la virola son de alpaca.
imp-ref	Mate Imperial	Imperial con Refuerzo de Alpaca	stock	Entrega inmediata	$50,000	img/imp-ref-1.jpg |img/imp-ref-2.jpg | img/imp-ref-3.jpg	Cuenta con una calabaza premium, como con virola,fleje y refuerzo de base de alpaca.
tor-acero	Mate Torpedo	Torpedo Virola de Acero	stock	Entrega inmediata	$25,000	img/tor-ace-1.jpg | img/tor-ace-2.jpg | img/tor-ace-3.jpg	Virola de acero.
imp-crudo	Mate Imperial	Imperial Cuero Crudo con Costura al Tiento	stock	Entrega inmediata	$58,000	img/imp-crudo-1.jpg | img/imp-crudo-2.jpg | img/imp-crudo-3.jpg	Cuenta con una calabaza premium, como con virola y fleje de alpaca.
cam-crudo	Mate Camionero	Camionero de Cuero Crudo con Virola Volcada	stock	Entrega inmediata	$64,000	img/cam-cr-1.jpg | img/cam-cr-3.jpg | img/cam-cr-4.jpg 	Cuenta con una corona y detalles en bronce.
b-ch	Bombilla	Bombilla Chata	stock	Entrega inmediata	$3,000	img/b-ch-1.jpg	Bombilla de acero.
yer-ga	Accesorios	Yerbero de gamuza	stock	Entrega inmediata	$12,000	img/yer-ga-1.jpg | img/yer-ga-2.jpg	Cuenta con costura doble en el cierre y tiene una capacidad de 400g.
bom-alp-lis	Bombillon	Bombillon de Alpaca y Bronce Liso	stock	Entrega inmediata	$28,000	img/bom-alp-lis-1.jpg | img/bom-alp-lis-2.jpg 	Una bombilla combinada de alpaca y bronce, con una pala ancha para que no se tape.
bom-or	Bombillon	Bombillon Orfebre	stock	Entrega inmediata	$36,000	img/bom-or-1.jpg | img/bom-or-2.jpg	Un bombillon con caño cincelado semi curvo, con anillos diseñados y  pala ancha de alpaca.
bom-pr	Bombillon	Bombillon Premium Semi Curvo	stock	Entrega inmediata	$36,000	img/bom-br-1.jpg | img/bom-br-2.jpg	Un bombillon con caño cincelado semi curvo, anillos diseñados de bronce y pala ancha de alpaca.
bom-r-c	Bombillon	Bombillon Pico de Rey Cincelado con Bronce	stock	Entrega inmediata	$20,000	img/bom-r-c-1.jpg | img/bom-r-c-2.jpg	Bombillon en combinacion de acero y bronce Cincelado.
bom-loro-a	Bombillon	Bombillon Pico de Loro	stock	Entrega inmediata	$24,000	img/bom-loro-a-1.jpg | img/bom-loro-a-2.jpg	Bombillon en combinacion de acero y bronce liso, con filtro ancho.
Crio-vir	Mate Criollo	Criollo con Virola	stock	Entrega inmediata	$32,000	img/Crio-vir-1.jpg | img/Crio-vir-2.jpg 	Mate criollo con virola de acero y base regulable de cuero crudo.
imp-al	Mate Imperial	Imperial de Alpaca	stock	Entrega inmediata	$34,000	img/imp-al-1.jpg | img/imp-al-2.jpg | img/imp-al-3.jpg	Interior de calabaza, con fleje y virola de alpaca.
tor-al	Mate torpedo	Torpedo Cincelado	stock	Entrega inmediata	$33,000	img/tor-al-1.jpg | img/tor-al-2.jpg | img/tor-al-3.jpg	Interior de calabaza, con virola de alpaca cincelada.
tor-crio	Mate Criollo	Torpedo Criollo	stock	Entrega inmediata	$34,000	img/tor-crio-1.jpg | img/tor-crio-2.jpg	Calabaza pulida con virola de alpaca cincelada y base de cuero crudo.
cam-alg	Mate Algarrobo	Camionero de algarrobo	stock	Entrega inmediata	$22,000	img/cam-alg-1.jpg | img/cam-alg-2.jpg | img/cam-alg-3.jpg	Virola de acero.
criollo	Mate Criollo	Mate Criollo 	stock	Entrega inmediata	$18,000	img/criollo-1.jpg	Calabaza pulida con base de cuero crudo.
tr-sys	Termos	Termo System	stock	Entrega inmediata	$38,000	img/tr-sys-3.jpg | img/tr-sys-1.jpg | img/tr-sys-2.jpg	Termo con pico cebador, tiene la capacidad de 1,2L.
tr-man	Termos	Termo Media Manija	stock	Entrega inmediata	$22,000	img/tr-man-1.jpg | img/tr-man-2.jpg	Termo color gris.
bom-r-l	Bombillon	Bombillon Pico de Rey Liso con Bronce	stock	Entrega inmediata	$18,000	img/bom-r-l-1.jpg | img/bom-r-l-2.jpg	Compuesta por una combinacion de acero y bronce con filtro ancho.
b-loro	Bombilla	Pico de Loro	stock	Entrega inmediata	$5,500	img/b-loro-1.jpg | img/b-loro-2.jpg	Bombilla de acero.
bom-pr-cr	Bombillon	Bombillon Premium Curvo	stock	Entrega inmediata	$36,000	img/bom-pr-cr-1.jpg	Trabajo artesanal con caño cincelado, dijes en bronce y alpaca.
bom-r	Bombillon	Bombillon Pico de Rey	stock	Entrega inmediata	$9,000	img/bom-r-1.jpg | img/bom-r-2.jpg	Bombillono de acero.
b-loro-c	Bombilla	Bombilla Pico de Loro Cincelada	stock	Entrega inmediata	$12,000	img/b-loro-c-1.jpg	Bombilla de acero con caño cincelado.
c-cua	Canasta	Canasta Cuadrada	stock	Entrega inmediata	$18,000	img/c-cua-1.jpg | img/c-cua-2.jpg	Canasta para transportar todo lo necesario para un dia de mates.
c-ov	Canasta	Canasta Ovalada	stock	Entrega inmediata	$16,000	img/c-ov-1.jpg | img/c-ov-2.jpg	Canasta para llevar tu termo y mate.
tote	Bolso	Matera Tote Bag	stock	Entrega inmediata	$35,000	img/tote-1.jpg | img/tote-2.jpg | img/tote-3.jpg	Matera negra impermeable, gran espacio en su interior y bolsillos por fuera. Se puede usar como bolso o cartera.
pr-b	Accesorios	Porta Bombilla 	stock	Entrega inmediata	$0	img/pr-b-1.jpg	Se hacen a medida para el uso que le de cada persona. Madera pinotea.
cr-reg	Mate Criollo	Mate Criollo con Virola de Acero 	stock	Entrega inmediata	$26,000	img/cr-reg-1.jpg | img/cr-reg-2.jpg | img/cr-reg-3.jpg | img/cr-reg-4.jpg	Compuesto por una virola de acero, con calabaza pulida y base de cuero crudo regulable.

cam	Mate Camionero	Camionero	encargue	Por Encargue	$26,000	img/cam-1.jpg	Interior de calabaza, con virola de acero.
imp-labrado	Mate Imperial	Imperial Cuero Repujado	encargue	Por Encargue	$40,000	img/imp-repu-1.jpg |img/imp-repu-2.jpg | img/imp-repu-3.jpg	Cuenta con una calabaza premium, como con virola y fleje de alpaca.
imp-r-b	Mate Imperial	Imperial con Refuerzos y Bolitas	encargue	Por Encargue	$56,000	img/imp-r-b-1.jpg | img/imp-r-b-2.jpg 	Compuesto por una calabaza seleccionada,tanto la virola lisa como su guarda y los refuerzos de la base son de 100% alpaca.
imp-c	Mate Imperial	Imperial de Cuero Croco	encargue	Por Encargue	$38,000	img/imp-c-1.jpg	Interior de calabaza, tanto su virola lisa como su guarda son 100% alpaca.
imp-cr-ref	Mate imperial	Imperial de Cuero Crudo al tiento con Refuerzos 	encargue	Por Encargue	$74,000	img/imp-cr-ref-1.jpg | img/imp-cr-ref-2.jpg 	Calabaza seleccionada, tanto su virola como su guarda y el refuerzo de la base son 100% alpaca. Combinado con cuero crudo y una costura al tiento.
cn-c-c	Canasta	Canasta de Cuero Cuadrada	encargue	Por Encargue	$48,000	img/cn-c-c-1.jpg 	Canasta matera cuadrada en cuero vacuno negro con costuras claras a contraste, remaches reforzados y manija rígida.
cn-c-o	Canasta	Canasta de Cuero Ovalada	encargue	Por Encargue	$46,000	img/cn-c-o-1.jpg	Canasta matera ovalada en cuero vacuno negro con labrado sutil, costuras claras a contraste, remaches y manija rígida.
b-bar	Canasta	Bolso Bari	encargue	Por Encargue	$38,000	img/b-bar1.jpg	Bolso materocon detalles y manija en cuero suela, sujetador de termo,apertura frontal amplia y bolsillos laterales con doble cierre. Disponible en negro, verde oliva y arena
t-m-n	Termo	Termo media manija 	encargue	Por Encargue	$28,000	img/t-m-n-1.jpg | img/t-m-n-2.jpg | img/t-m-n-3.jpg	Termo media manija color negro.
p-ter	Canasta	Porta termo	encargue	Por Encargue	$20,000.00	img/p-ter-1.jpg	Matera de cuero negro con costura blanca en el borde, manija superior y tiras laterales.
tor-c	Torpedo	Torpedo Cuero Crudo	encargue	por Encargue	$54,000	img/tor-c-1.jpg | img/tor-c-2.jpg 	Mate Torpedode calabaza forrado en cuero crudo claro con costura al tiento a mano, base de cuatro patas y virola de alpaca cincelada.
tor-c-lac	Torpedo 	Torpedo Cuero Crudo al Lacre	encargue	por Encargue	$65,000	img/tor-c-lac-1.jpg |img/tor-c-lac-2.jpg	Interior de calabaza, forrado a mano con costura tiento. Tanto su virola al lacre como el refuezo de la base son de 100% alpaca.
tor-c-ref	Torpedo	Torpedo de Cuero Crudo con refuerzo	encargue	Por Encargue	$72,000	img/tor-c-ref-1.jpg	Interior de calabaza, forrado a mano con costura doble. Tanto su virola como el refuezo de la base son de 100% alpaca.
tor-lac	Torpedo	Torpedo al Lacre	encargue	Por Encargue	$59,000	img/tor-lac-1.jpg	Interior de calabaza con virola trabajada a mano.
tor-lac-br	Torpedo 	Torpedo al Lacre con Aro de Bronce	encargue	Por Encargue	$61,000	img/tor-lac-br-1.jpg	Mate de calabaza en cuero bordó con base de cuatro patas a juego y virola mixta cincelada con guarda floral y detalle trenzado.
tor-cr-lc	Criollo	Torpedo al Lacre Criollo	encargue	por Encargue	$58,000	img/tor-cr-lc-1.jpg | img/tor-cr-lc-1.jpg	Interior de calabaza, cuero con costuras a mano, virola trabajado al lacre y una base de cuero.
imp-cr-cal	Criollo	Imperial Criollo	encargue	por Encargue	$34,500	img/imp-cr-cal.jpg	Mate de calabaza pulida, con virola lis y guarda de 100% alpaca, acompañado de una base de cuero crudo.
imp-cr-liso	Criollo	Imperial Criollo Liso	encargue	por Encargue	$38,000	img/imp-cr-liso.jpg	Mate artesanal de calabaza forrado en cuero negro con costuras cruzadas, posamate de cuero a juego y virola ancha cincelada con guarda geométr
imp-cr-rep	Criollo	Imperial Criollo cuero Repujado 	encargue	por Encargue	$46,000	img/imp-cr-rep.jpg	Interior de calabaza, cuero repujado, virola mixta y una base de cuero.
ran	Algarrobo	Ranchero	encargue	por Encargue	$32,000	img/ran-1.jpg 	Mate de algarrobo, pintado. Con detalle de la cruz en su frente.
tote-cr	Canasta	Tote bag Cremita	encargue	por Encargue	$35,000	img/tote-cr-1.jpg	Matera Cremita impermeable, gran espacio en su interior y bolsillos por fuera. Se puede usar como bolso o cartera.
imp-r-b-rep	Imperial	Imperial con Refuerzos y Bolitas Repujado	encargue	por Encargue	$58,000	img/imp-r-b-rep-1.jpg | img/imp-r-b-rep-2.jpg | img/imp-r-b-rep-3.jpg  | img/imp-r-b-rep-4.jpg 	Compuesto por una calabaza seleccionada,tanto la virola lisa como su guarda y los refuerzos de la base son de 100% alpaca. Combinado con su cuero repujado.
c-aut	Canasta	Porta mate	encargue	por Encargue	$10,000	img/c-aut-1.jpg	Porta mate para el auto.


comb-1	Ofertas	Combo 1	stock	Entrega inmediata	$58,950	img/comb-1.jpeg	Mate coquito, termo system y bombilla pico de loro.
comb-2	Ofertas	Combo 2	stock	Entrega inmediata	$50,400	img/comb-2.jpeg	Mate Galleta, termo media manija gris y bombilla pico de rey.
comb-3	Ofertas	Combo 3	stock	Entrega inmediata	$81,900	img/comb-3.jpeg	Torpedo Cincelado de Alpaca, termo system y bombillon pico de rey cincelado de bronce.
comb-4	Ofertas	Combo 4	stock	Entrega inmediata	$113,400	img/comb-4.jpeg	Mate imperial de cuero crudo con costura al tiento, termo system y pico de loro de alpaca.
comb-5	Ofertas	Combo 5	stock	Entrega inmediata	$64,800	img/comb-5.jpeg	Mate criollo con virola de acero y base de cuero crudo, bombillon premium de alpaca y bronce y yerbero de gamuza.
comb-6	Ofertas	Combo 6	stock	Entrega inmediata	$65,700	img/comb-6.jpeg	Mate torpedo con virola cincelada y refuerzo en la base de 100% alpaca, bombillon pico de rey y yerbero de gamuza
comb-7	Ofertas	Combo 7	stock	Entrega inmediata	$54,900	img/comb-7.jpeg	Torpedo con virola de acero y bombilon premium.
`.trim();

function parsearPrecio(valor) {
  if (!valor) return null;
  const limpio = String(valor).trim();
  if (!limpio || limpio.toLowerCase() === "null" || limpio.toLowerCase() === "consultar") {
    return null;
  }
  const normalizado = limpio
    .replace(/[^\d.,-]/g, "")
    .replace(/(\.\d{1,2}|,\d{1,2})$/, "")
    .replace(/[.,]/g, "");
  const numero = Number(normalizado);
  return Number.isNaN(numero) ? null : numero;
}

function parsearImagenes(textoImagenes) {
  if (!textoImagenes) return [];
  return String(textoImagenes)
    .split("|")
    .map(ruta => ruta.trim())
    .filter(Boolean);
}

function cargarProductosDesdeTSV(tsv) {
  return tsv
    .split(/\r?\n/)
    .map(linea => linea.trim())
    .filter(Boolean)
    .map((linea, indice) => {
      const cols = linea.split("\t");
      if (indice === 0 && (cols[0] || "").trim().toLowerCase() === "id") {
        return null;
      }

      const [
        id = "",
        categoria = "Sin categoría",
        nombre = "Producto sin nombre",
        estado = "stock",
        demora = "Consultar",
        precioRaw = "",
        imagenesRaw = "",
        detalle = "",
        descripcionLarga = "",
        precioAnteriorRaw = ""
      ] = cols.map(c => (c || "").trim());

      const imagenes = parsearImagenes(imagenesRaw);

      return {
        id: id || `producto-${indice + 1}`,
        categoria,
        nombre,
        estado: estado.toLowerCase() || "stock",
        demora,
        precio: parsearPrecio(precioRaw),
        precioAnterior: parsearPrecio(precioAnteriorRaw),
        imagen: imagenes.length > 1 ? imagenes : (imagenes[0] || ""),
        detalle,
        descripcionLarga: descripcionLarga || undefined
      };
    })
    .filter(Boolean);
}

const productos = [
  ...cargarProductosDesdeTSV(DATOS_PLANILLA_TSV)
];

const grilla = document.getElementById("grilla-productos");
const seccionOfertas = document.getElementById("seccion-ofertas");
const grillaOfertas = document.getElementById("grilla-ofertas");
const btnVerTodasOfertas = document.getElementById("btn-ver-todas-ofertas");
const botonesFiltro = document.querySelectorAll(".filtro-btn");
const botonesCategoria = document.querySelectorAll(".categoria-btn");
const subBarraMates = document.getElementById("sub-categorias-mates");
const botonesSubCategoria = document.querySelectorAll(".sub-categoria-btn");
const subBarraBombillas = document.getElementById("sub-categorias-bombillas");
const botonesSubBombilla = document.querySelectorAll(".sub-bombilla-btn");
const btnWspGeneral = document.getElementById("btn-wsp-general");

// Referencias del Modal
const modal = document.getElementById("modal-producto");
const btnCerrarModal = document.getElementById("modal-cerrar");
const zoomContenedor = document.getElementById("modal-zoom-contenedor");
const modalImgPrincipal = document.getElementById("modal-img-principal");
const modalPrev = document.getElementById("modal-prev");
const modalNext = document.getElementById("modal-next");
const modalMiniaturas = document.getElementById("modal-miniaturas");
const modalCategoria = document.getElementById("modal-categoria");
const modalTitulo = document.getElementById("modal-titulo");
const modalDisponibilidad = document.getElementById("modal-disponibilidad");
const modalBadgeOferta = document.getElementById("modal-badge-oferta");
const modalDescripcion = document.getElementById("modal-descripcion");
const modalFilaPrecio = document.getElementById("modal-fila-precio");
const modalBtnAgregar = document.getElementById("modal-btn-agregar");
const modalBtnWsp = document.getElementById("modal-btn-wsp");

// Referencias del Carrito
const CLAVE_CARRITO_STORAGE = "mates_campestre_carrito_v1";
const btnCarritoBarra = document.getElementById("btn-carrito-barra");
const carritoContadorBarra = document.getElementById("carrito-contador-barra");
const carritoOverlay = document.getElementById("carrito-overlay");
const btnCerrarCarrito = document.getElementById("carrito-cerrar");
const carritoLista = document.getElementById("carrito-lista");
const carritoPie = document.getElementById("carrito-pie");
const carritoTotalPanel = document.getElementById("carrito-total-panel");
const carritoNotaCotizar = document.getElementById("carrito-nota-cotizar");
const carritoBtnWsp = document.getElementById("carrito-btn-wsp");
const carritoBtnVaciar = document.getElementById("carrito-btn-vaciar");

let carrito = cargarCarritoDesdeStorage();

let filtroEstadoActual = "todos";
let filtroCategoriaActual = "todas";
const inputBuscador = document.getElementById("buscador-modelo");
const btnLimpiarBusqueda = document.getElementById("btn-limpiar-busqueda");
let textoBusquedaActual = "";
const indiceFotoTarjeta = {};
let fotosModalActuales = [];
let indiceFotoModal = 0;
let idProductoModalActual = null;

const SUBTIPOS_MATES = [
  "mates",
  "mate",
  "mate criollo",
  "mates criollos",
  "mate imperial",
  "mates imperiales",
  "mate camionero",
  "mates camioneros",
  "mate torpedo",
  "mates torpedos",
  "mates de algarrobo",
  "mate de algarrobo",
  "mate algarrobo",
  "mates algarrobo",
  "algarrobo"
];

const SUBTIPOS_BOMBILLAS = [
  "bombillas y bombillones",
  "bombillas / bombillones",
  "bombillas",
  "bombilla",
  "bombillones",
  "bombillon"
];

function normalizarTexto(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function esEstadoEncargo(estadoTexto) {
  const est = normalizarTexto(estadoTexto);
  return est === "encargo" || est === "encargue" || est.includes("encarg");
}

function esEstadoStock(estadoTexto) {
  const est = normalizarTexto(estadoTexto);
  return est === "stock" || est.includes("stock") || est.includes("inmediata");
}

function esProductoEnOferta(prod) {
  const tieneDescuentoReal =
    typeof prod.precioAnterior === "number" &&
    !Number.isNaN(prod.precioAnterior) &&
    typeof prod.precio === "number" &&
    !Number.isNaN(prod.precio) &&
    prod.precioAnterior > prod.precio;

  const marcadoEnEstado = normalizarTexto(prod.estado).includes("oferta");
  const marcadoEnCategoria = normalizarTexto(prod.categoria).includes("oferta");
  return tieneDescuentoReal || marcadoEnEstado || marcadoEnCategoria;
}

function calcularPorcentajeOff(prod) {
  if (
    typeof prod.precioAnterior === "number" &&
    !Number.isNaN(prod.precioAnterior) &&
    prod.precioAnterior > 0 &&
    typeof prod.precio === "number" &&
    !Number.isNaN(prod.precio) &&
    prod.precioAnterior > prod.precio
  ) {
    const pct = Math.round(((prod.precioAnterior - prod.precio) / prod.precioAnterior) * 100);
    return pct > 0 ? `-${pct}% OFF` : "Oferta";
  }
  return "Oferta";
}

function normalizarImagenes(imagen) {
  if (Array.isArray(imagen)) {
    return imagen.filter(Boolean);
  }
  return imagen ? [imagen] : [];
}

function esPrecioACotizar(precio) {
  return typeof precio !== "number" || Number.isNaN(precio) || precio <= 0;
}

function formatearPrecio(precio) {
  if (!esPrecioACotizar(precio)) {
    return `$ ${precio.toLocaleString("es-AR")}`;
  }
  return "A cotizar";
}

function crearLinkWhatsApp(mensaje) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

function construirMensajeWhatsAppProducto(prod, textoBadge, precioTexto, enOferta) {
  const precioLinea = enOferta && prod.precioAnterior
    ? `• Precio: ${precioTexto} (antes ${formatearPrecio(prod.precioAnterior)} — Oferta)`
    : `• Precio: ${precioTexto}`;

  return [
    "¡Hola! Estaba viendo el catálogo de Mates Campestre y quería hacer una consulta por:",
    `• Producto: ${prod.nombre}`,
    `• Disponibilidad: ${textoBadge}`,
    precioLinea,
    "",
    "¿Me pasás más info?"
  ].join("\n");
}

function svgFallback(ruta) {
  return `data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22><rect width=%22100%25%22 height=%22100%25%22 fill=%22%23e6dccb%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%236e472b%22 font-family=%22sans-serif%22 font-size=%2215%22>Subir foto: ${ruta}</text></svg>`;
}

if (btnWspGeneral) {
  btnWspGeneral.href = crearLinkWhatsApp(
    "Hola Mates Campestre! Estuve viendo el catálogo y quería hacer una consulta."
  );
}

/* ==================== LÓGICA DEL CARRITO ==================== */

function cargarCarritoDesdeStorage() {
  try {
    const guardado = localStorage.getItem(CLAVE_CARRITO_STORAGE);
    if (!guardado) return [];
    const parsed = JSON.parse(guardado);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function guardarCarritoEnStorage() {
  try {
    localStorage.setItem(CLAVE_CARRITO_STORAGE, JSON.stringify(carrito));
  } catch {
    // Ignorar si el navegador bloquea almacenamiento local
  }
}

function agregarAlCarrito(idProducto, botonOrigen = null) {
  const prod = productos.find(p => p.id === idProducto);
  if (!prod) return;

  const existente = carrito.find(item => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ id: idProducto, cantidad: 1 });
  }

  guardarCarritoEnStorage();
  actualizarUIcarrito();

  if (botonOrigen) {
    const textoOriginal = botonOrigen.dataset.textoOriginal || botonOrigen.textContent.trim();
    botonOrigen.dataset.textoOriginal = textoOriginal;
    botonOrigen.textContent = "✓ Agregado";
    botonOrigen.classList.add("agregado-ok");

    clearTimeout(botonOrigen._timerFeedback);
    botonOrigen._timerFeedback = setTimeout(() => {
      botonOrigen.textContent = textoOriginal;
      botonOrigen.classList.remove("agregado-ok");
    }, 1100);
  }
}

function cambiarCantidadCarrito(idProducto, delta) {
  const idx = carrito.findIndex(item => item.id === idProducto);
  if (idx === -1) return;

  carrito[idx].cantidad += delta;
  if (carrito[idx].cantidad <= 0) {
    carrito.splice(idx, 1);
  }

  guardarCarritoEnStorage();
  actualizarUIcarrito();
}

function quitarDelCarrito(idProducto) {
  carrito = carrito.filter(item => item.id !== idProducto);
  guardarCarritoEnStorage();
  actualizarUIcarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarritoEnStorage();
  actualizarUIcarrito();
}

function construirMensajeWhatsAppCarrito(itemsDetallados, totalEstimado, hayACotizar) {
  const lineas = [
    "¡Hola Mates Campestre! 👋 Quiero hacer el siguiente pedido desde el catálogo:",
    ""
  ];

  itemsDetallados.forEach(({ prod, cantidad, subtotal }) => {
    const disp = esEstadoEncargo(prod.estado) ? "Por encargue" : "Stock";
    const precioUnit = formatearPrecio(prod.precio);
    const subtotalTxt = esPrecioACotizar(prod.precio)
      ? "A cotizar"
      : `$ ${subtotal.toLocaleString("es-AR")}`;

    lineas.push(`• ${cantidad}x ${prod.nombre} (${disp}) — ${precioUnit} c/u → ${subtotalTxt}`);
  });

  lineas.push("");
  if (hayACotizar && totalEstimado > 0) {
    lineas.push(`*Total parcial:* $ ${totalEstimado.toLocaleString("es-AR")} (+ ítems a cotizar)`);
  } else if (hayACotizar) {
    lineas.push("*Total:* A cotizar según medidas");
  } else {
    lineas.push(`*Total estimado:* $ ${totalEstimado.toLocaleString("es-AR")}`);
  }

  lineas.push("", "¿Me confirmás disponibilidad y cómo coordinamos el pago y envío?");
  return lineas.join("\n");
}

function actualizarUIcarrito() {
  carrito = carrito.filter(item => productos.some(p => p.id === item.id));

  let cantidadTotal = 0;
  let totalEstimado = 0;
  let hayACotizar = false;

  const itemsDetallados = carrito.map(item => {
    const prod = productos.find(p => p.id === item.id);
    const esCotizar = esPrecioACotizar(prod.precio);
    const subtotal = esCotizar ? 0 : prod.precio * item.cantidad;

    cantidadTotal += item.cantidad;
    totalEstimado += subtotal;
    if (esCotizar) hayACotizar = true;

    return { prod, cantidad: item.cantidad, subtotal };
  });

  if (carritoContadorBarra) {
    carritoContadorBarra.textContent = cantidadTotal;
  }
  if (btnCarritoBarra) {
    btnCarritoBarra.classList.toggle("con-items", cantidadTotal > 0);
  }

  if (!carritoLista) return;

  if (itemsDetallados.length === 0) {
    carritoLista.innerHTML = `
      <div class="carrito-vacio">
        <p>Tu carrito está vacío</p>
        <span>Sumá mates, bombillas, termos o combos desde el catálogo para armar tu pedido en un solo mensaje.</span>
      </div>
    `;
    if (carritoPie) carritoPie.hidden = true;
    return;
  }

  carritoLista.innerHTML = itemsDetallados.map(({ prod, cantidad, subtotal }) => {
    const fotos = normalizarImagenes(prod.imagen);
    const foto = fotos[0] || "";
    const disp = esEstadoEncargo(prod.estado) ? "Por encargue" : "Entrega inmediata";
    const subtotalTexto = esPrecioACotizar(prod.precio)
      ? "A cotizar"
      : `$ ${subtotal.toLocaleString("es-AR")}`;

    return `
      <div class="carrito-item">
        <img
          src="${foto}"
          alt="${prod.nombre}"
          class="carrito-item-img"
          loading="lazy"
          decoding="async"
          onerror="this.src='${svgFallback(foto)}'"
        />
        <div class="carrito-item-info">
          <h3 class="carrito-item-nombre">${prod.nombre}</h3>
          <span class="carrito-item-meta">${disp} · ${subtotalTexto}</span>
          <div class="carrito-item-controles">
            <div class="carrito-cantidad-box">
              <button type="button" class="btn-cant" onclick="cambiarCantidadCarrito('${prod.id}', -1)" aria-label="Restar uno">−</button>
              <span class="carrito-cant-num">${cantidad}</span>
              <button type="button" class="btn-cant" onclick="cambiarCantidadCarrito('${prod.id}', 1)" aria-label="Sumar uno">+</button>
            </div>
            <button type="button" class="btn-quitar-item" onclick="quitarDelCarrito('${prod.id}')">
              Quitar
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  if (carritoPie) carritoPie.hidden = false;
  if (carritoTotalPanel) {
    carritoTotalPanel.textContent =
      totalEstimado > 0 ? `$ ${totalEstimado.toLocaleString("es-AR")}` : "A cotizar";
  }
  if (carritoNotaCotizar) {
    carritoNotaCotizar.hidden = !hayACotizar;
  }
  if (carritoBtnWsp) {
    const mensajePedido = construirMensajeWhatsAppCarrito(itemsDetallados, totalEstimado, hayACotizar);
    carritoBtnWsp.href = crearLinkWhatsApp(mensajePedido);
  }
}

function abrirCarrito() {
  if (!carritoOverlay) return;
  actualizarUIcarrito();
  carritoOverlay.classList.add("abierto");
  carritoOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function cerrarCarrito() {
  if (!carritoOverlay) return;
  carritoOverlay.classList.remove("abierto");
  carritoOverlay.setAttribute("aria-hidden", "true");
  if (!modal || !modal.classList.contains("abierto")) {
    document.body.style.overflow = "";
  }
}

if (btnCarritoBarra) btnCarritoBarra.addEventListener("click", abrirCarrito);
if (btnCerrarCarrito) btnCerrarCarrito.addEventListener("click", cerrarCarrito);
if (carritoBtnVaciar) carritoBtnVaciar.addEventListener("click", vaciarCarrito);

if (carritoOverlay) {
  carritoOverlay.addEventListener("click", (e) => {
    if (e.target === carritoOverlay) cerrarCarrito();
  });
}

/* ==================== NAVEGACIÓN Y FILTROS ==================== */

function esCategoriaDeMate(catNormalizada) {
  return SUBTIPOS_MATES.some(sub => catNormalizada === sub || catNormalizada.includes(sub));
}

function esItemDeBombillas(catNormalizada, nombreNormalizado) {
  return (
    catNormalizada.includes("bombilla") ||
    catNormalizada.includes("bombillon") ||
    nombreNormalizado.includes("bombilla") ||
    nombreNormalizado.includes("bombillon")
  );
}

let subBarraMatesAbierta = false;
let subBarraBombillasAbierta = false;

function actualizarVisibilidadSubBarras() {
  if (subBarraMates) {
    subBarraMates.classList.toggle("abierta", subBarraMatesAbierta);
  }
  if (subBarraBombillas) {
    subBarraBombillas.classList.toggle("abierta", subBarraBombillasAbierta);
  }
}

function coincideCategoria(prod, categoriaSeleccionada) {
  const sel = normalizarTexto(categoriaSeleccionada);
  if (!sel || sel === "todas") return true;

  const catProd = normalizarTexto(prod.categoria);
  const nombreProd = normalizarTexto(prod.nombre);

  if (sel === "bombillas y bombillones") {
    return esItemDeBombillas(catProd, nombreProd);
  }

  if (sel === "bombillas") {
    return (
      catProd.includes("bombilla") ||
      nombreProd.includes("bombilla")
    ) && !catProd.includes("bombillon") && !nombreProd.includes("bombillon");
  }

  if (sel === "bombillones") {
    return (
      catProd.includes("bombillon") ||
      nombreProd.includes("bombillon")
    );
  }

  if (sel === "mates") {
    return esCategoriaDeMate(catProd);
  }

  if (
    sel === "mate algarrobo" ||
    sel === "mates algarrobo" ||
    sel === "mate de algarrobo" ||
    sel === "mates de algarrobo" ||
    sel === "algarrobo"
  ) {
    return catProd.includes("algarrobo") || nombreProd.includes("algarrobo");
  }

  return catProd === sel || catProd.includes(sel);
}

function cambiarFotoTarjeta(idProducto, direccion, event) {
  if (event) event.stopPropagation();
  const prod = productos.find(p => p.id === idProducto);
  if (!prod) return;

  const fotos = normalizarImagenes(prod.imagen);
  if (fotos.length <= 1) return;

  const actual = indiceFotoTarjeta[idProducto] || 0;
  const nuevoIndice = (actual + direccion + fotos.length) % fotos.length;
  indiceFotoTarjeta[idProducto] = nuevoIndice;

  const imgEl = document.getElementById(`img-tarjeta-${idProducto}`);
  if (imgEl) {
    imgEl.src = fotos[nuevoIndice];
  }

  const puntos = document.querySelectorAll(`#puntos-${idProducto} .punto-foto`);
  puntos.forEach((punto, idx) => {
    punto.classList.toggle("activo", idx === nuevoIndice);
  });
}

function resetearZoom() {
  if (!zoomContenedor || !modalImgPrincipal) return;
  zoomContenedor.classList.remove("zoom-activo");
  modalImgPrincipal.style.transformOrigin = "center center";
}

function actualizarFotoModal(nuevoIndice) {
  if (!fotosModalActuales.length || !modalImgPrincipal) return;

  indiceFotoModal = (nuevoIndice + fotosModalActuales.length) % fotosModalActuales.length;
  const fotoActual = fotosModalActuales[indiceFotoModal];

  resetearZoom();
  modalImgPrincipal.src = fotoActual;
  modalImgPrincipal.onerror = () => {
    modalImgPrincipal.src = svgFallback(fotoActual);
  };

  if (idProductoModalActual) {
    indiceFotoTarjeta[idProductoModalActual] = indiceFotoModal;
    const imgTarjeta = document.getElementById(`img-tarjeta-${idProductoModalActual}`);
    if (imgTarjeta) imgTarjeta.src = fotoActual;

    const puntos = document.querySelectorAll(`#puntos-${idProductoModalActual} .punto-foto`);
    puntos.forEach((punto, idx) => {
      punto.classList.toggle("activo", idx === indiceFotoModal);
    });
  }

  if (modalMiniaturas) {
    modalMiniaturas.querySelectorAll(".miniatura-btn").forEach((btn, idx) => {
      btn.classList.toggle("activa", idx === indiceFotoModal);
    });
  }
}

function cambiarFotoModal(direccion, event) {
  if (event) event.stopPropagation();
  if (fotosModalActuales.length <= 1) return;
  actualizarFotoModal(indiceFotoModal + direccion);
}

function abrirModalProducto(idProducto) {
  const prod = productos.find(p => p.id === idProducto);
  if (!prod || !modal) return;

  idProductoModalActual = idProducto;
  fotosModalActuales = normalizarImagenes(prod.imagen);
  indiceFotoModal = Math.min(
    indiceFotoTarjeta[idProducto] || 0,
    Math.max(fotosModalActuales.length - 1, 0)
  );

  const esStock = !esEstadoEncargo(prod.estado);
  const textoBadge = esStock ? "Entrega inmediata" : "Por encargue";
  const enOferta = esProductoEnOferta(prod);
  const precioTexto = formatearPrecio(prod.precio);
  const mensajeWsp = construirMensajeWhatsAppProducto(prod, textoBadge, precioTexto, enOferta);

  if (modalCategoria) modalCategoria.textContent = prod.categoria;
  if (modalTitulo) modalTitulo.textContent = prod.nombre;
  if (modalDisponibilidad) {
    modalDisponibilidad.textContent = `Disponibilidad: ${textoBadge}`;
  }
  if (modalBadgeOferta) {
    if (enOferta) {
      modalBadgeOferta.textContent = calcularPorcentajeOff(prod);
      modalBadgeOferta.hidden = false;
    } else {
      modalBadgeOferta.hidden = true;
    }
  }
  if (modalDescripcion) modalDescripcion.textContent = prod.descripcionLarga || prod.detalle;
  if (modalFilaPrecio) {
    if (enOferta && prod.precioAnterior) {
      modalFilaPrecio.innerHTML = `
        <span class="precio precio-oferta">${precioTexto}</span>
        <span class="precio-anterior">${formatearPrecio(prod.precioAnterior)}</span>
      `;
    } else {
      modalFilaPrecio.innerHTML = `<span id="modal-precio" class="precio">${precioTexto}</span>`;
    }
  }
  if (modalBtnAgregar) {
    modalBtnAgregar.textContent = "Agregar al carrito";
    modalBtnAgregar.classList.remove("agregado-ok");
    modalBtnAgregar.onclick = () => agregarAlCarrito(prod.id, modalBtnAgregar);
  }
  if (modalBtnWsp) {
    modalBtnWsp.href = crearLinkWhatsApp(mensajeWsp);
  }

  const tieneVarias = fotosModalActuales.length > 1;
  if (modalPrev && modalNext) {
    modalPrev.classList.toggle("visible", tieneVarias);
    modalNext.classList.toggle("visible", tieneVarias);
  }

  if (modalMiniaturas) {
    if (tieneVarias) {
      modalMiniaturas.innerHTML = fotosModalActuales.map((foto, idx) => `
        <button type="button" class="miniatura-btn ${idx === indiceFotoModal ? "activa" : ""}" data-idx="${idx}" aria-label="Ver foto ${idx + 1}">
          <img src="${foto}" alt="${prod.nombre} vista ${idx + 1}" loading="lazy" decoding="async" onerror="this.src='${svgFallback(foto)}'" />
        </button>
      `).join("");

      modalMiniaturas.querySelectorAll(".miniatura-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          actualizarFotoModal(Number(btn.dataset.idx));
        });
      });
    } else {
      modalMiniaturas.innerHTML = "";
    }
  }

  const fotoInicial = fotosModalActuales[indiceFotoModal] || "";
  resetearZoom();
  if (modalImgPrincipal) {
    modalImgPrincipal.src = fotoInicial;
    modalImgPrincipal.alt = prod.nombre;
    modalImgPrincipal.onerror = () => {
      modalImgPrincipal.src = svgFallback(fotoInicial);
    };
  }

  modal.classList.add("abierto");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function cerrarModalProducto() {
  if (!modal) return;
  modal.classList.remove("abierto");
  modal.setAttribute("aria-hidden", "true");
  if (!carritoOverlay || !carritoOverlay.classList.contains("abierto")) {
    document.body.style.overflow = "";
  }
  idProductoModalActual = null;
  resetearZoom();
}

if (modalPrev) {
  modalPrev.addEventListener("click", (e) => cambiarFotoModal(-1, e));
}

if (modalNext) {
  modalNext.addEventListener("click", (e) => cambiarFotoModal(1, e));
}

if (zoomContenedor && modalImgPrincipal) {
  zoomContenedor.addEventListener("mousemove", (e) => {
    if (!zoomContenedor.classList.contains("zoom-activo")) return;
    const rect = zoomContenedor.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    modalImgPrincipal.style.transformOrigin = `${x}% ${y}%`;
  });

  zoomContenedor.addEventListener("click", (e) => {
    if (e.target.closest(".modal-flecha") || e.target.closest(".modal-miniaturas")) return;
    const activo = zoomContenedor.classList.toggle("zoom-activo");
    if (activo) {
      const rect = zoomContenedor.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      modalImgPrincipal.style.transformOrigin = `${x}% ${y}%`;
    } else {
      resetearZoom();
    }
  });

  zoomContenedor.addEventListener("mouseleave", resetearZoom);
}

if (btnCerrarModal) {
  btnCerrarModal.addEventListener("click", cerrarModalProducto);
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModalProducto();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (carritoOverlay && carritoOverlay.classList.contains("abierto")) {
      cerrarCarrito();
      return;
    }
    if (modal && modal.classList.contains("abierto")) {
      cerrarModalProducto();
      return;
    }
  }
  if (!modal || !modal.classList.contains("abierto")) return;
  if (e.key === "ArrowLeft") cambiarFotoModal(-1);
  if (e.key === "ArrowRight") cambiarFotoModal(1);
});

const LIMITE_OFERTAS_DESTACADAS = 2;

function construirHTMLTarjeta(prod, modoMiniatura = false, cargarInmediato = false) {
  const fotos = normalizarImagenes(prod.imagen);
  const fotoActual = fotos[indiceFotoTarjeta[prod.id] || 0] || "";
  const tieneVarias = fotos.length > 1;
  const atributosCarga = cargarInmediato
    ? `decoding="async"`
    : `loading="lazy" decoding="async"`;

  const esStock = !esEstadoEncargo(prod.estado);
  const claseBadge = esStock ? "badge-stock" : "badge-encargo";
  const textoBadge = esStock ? "Entrega inmediata" : "Por encargue";
  const enOferta = esProductoEnOferta(prod);
  const textoOferta = calcularPorcentajeOff(prod);
  const precioTexto = formatearPrecio(prod.precio);

  const badgeOfertaHTML = enOferta
    ? `<span class="badge-oferta">${textoOferta}</span>`
    : "";

  const precioHTML = enOferta && prod.precioAnterior
    ? `<span class="precio precio-oferta">${precioTexto}</span><span class="precio-anterior">${formatearPrecio(prod.precioAnterior)}</span>`
    : `<span class="precio">${precioTexto}</span>`;

  if (modoMiniatura) {
    return `
      <article class="tarjeta tarjeta-oferta tarjeta-miniatura" data-id="${prod.id}" title="Ver detalle de ${prod.nombre}">
        <div class="tarjeta-media">
          ${badgeOfertaHTML}
          <img
            id="img-tarjeta-${prod.id}"
            class="foto-producto"
            src="${fotoActual}"
            alt="${prod.nombre}"
            ${atributosCarga}
            onerror="this.src='${svgFallback(fotoActual)}'"
          />
        </div>
        <div class="tarjeta-cuerpo">
          <h2 class="tarjeta-titulo">${prod.nombre}</h2>
          <div class="fila-precio">
            ${precioHTML}
          </div>
        </div>
      </article>
    `;
  }

  const controlesCarrusel = tieneVarias ? `
    <button type="button" class="btn-carrusel btn-prev" onclick="cambiarFotoTarjeta('${prod.id}', -1, event)" aria-label="Foto anterior">&#10094;</button>
    <button type="button" class="btn-carrusel btn-next" onclick="cambiarFotoTarjeta('${prod.id}', 1, event)" aria-label="Foto siguiente">&#10095;</button>
    <div id="puntos-${prod.id}" class="indicadores-fotos">
      ${fotos.map((_, idx) => `<span class="punto-foto ${idx === 0 ? "activo" : ""}"></span>`).join("")}
    </div>
  ` : "";

  return `
    <article class="tarjeta ${enOferta ? "tarjeta-oferta" : ""}" data-id="${prod.id}">
      <div class="tarjeta-media">
        <span class="badge-estado ${claseBadge}">${textoBadge}</span>
        ${badgeOfertaHTML}
        ${controlesCarrusel}
        <img
          id="img-tarjeta-${prod.id}"
          class="foto-producto"
          src="${fotoActual}"
          alt="${prod.nombre}"
          ${atributosCarga}
          onerror="this.src='${svgFallback(fotoActual)}'"
        />
      </div>
      <div class="tarjeta-cuerpo">
        <span class="categoria-tag">${prod.categoria}</span>
        <h2 class="tarjeta-titulo">${prod.nombre}</h2>
        <p class="tarjeta-detalle">${prod.detalle}</p>
        <div class="tarjeta-pie">
          <div class="fila-precio">
            ${precioHTML}
          </div>
          <button type="button" class="btn-ver-detalle">
            Ver fotos y detalle
          </button>
          <button type="button" class="btn-agregar-carrito" onclick="event.stopPropagation(); agregarAlCarrito('${prod.id}', this)">
            Agregar al carrito
          </button>
        </div>
      </div>
    </article>
  `;
}

function enlazarEventosTarjetas(contenedor) {
  if (!contenedor) return;
  contenedor.querySelectorAll(".tarjeta").forEach(tarjeta => {
    tarjeta.addEventListener("click", (e) => {
      if (
        e.target.closest("a") ||
        e.target.closest(".btn-agregar-carrito") ||
        e.target.closest(".btn-carrusel")
      ) {
        return;
      }
      abrirModalProducto(tarjeta.dataset.id);
    });
  });
}

function renderizarSeccionOfertas(estadoNormalizado, filtroCategoria, textoNormalizado) {
  if (!seccionOfertas || !grillaOfertas) return;

  const productosEnOferta = productos.filter(esProductoEnOferta);
  const hayFiltrosActivos =
    estadoNormalizado !== "todos" ||
    normalizarTexto(filtroCategoria) !== "todas" ||
    Boolean(textoNormalizado);

  if (productosEnOferta.length === 0 || hayFiltrosActivos) {
    seccionOfertas.hidden = true;
    grillaOfertas.innerHTML = "";
    return;
  }

  const ofertasDestacadas = productosEnOferta.slice(0, LIMITE_OFERTAS_DESTACADAS);
  seccionOfertas.hidden = false;
  grillaOfertas.innerHTML = ofertasDestacadas
    .map(prod => construirHTMLTarjeta(prod, true, true))
    .join("");
  enlazarEventosTarjetas(grillaOfertas);
}

function renderizarProductos(filtroEstado = filtroEstadoActual, filtroCategoria = filtroCategoriaActual) {
  if (!grilla) return;

  filtroEstadoActual = filtroEstado;
  filtroCategoriaActual = filtroCategoria;
  actualizarVisibilidadSubBarras();

  const estadoNormalizado = normalizarTexto(filtroEstado);
  const textoNormalizado = normalizarTexto(textoBusquedaActual);

  renderizarSeccionOfertas(estadoNormalizado, filtroCategoria, textoNormalizado);

  const filtrados = productos.filter(p => {
    let pasaEstado = true;
    if (estadoNormalizado === "stock") {
      pasaEstado = esEstadoStock(p.estado);
    } else if (estadoNormalizado === "encargo" || estadoNormalizado === "encargue") {
      pasaEstado = esEstadoEncargo(p.estado);
    } else if (estadoNormalizado === "oferta" || estadoNormalizado === "ofertas") {
      pasaEstado = esProductoEnOferta(p);
    }

    const pasaCategoria = coincideCategoria(p, filtroCategoria);

    let pasaBusqueda = true;
    if (textoNormalizado) {
      const camposProducto = normalizarTexto([
        p.nombre,
        p.categoria,
        p.detalle,
        p.descripcionLarga || ""
      ].join(" "));
      pasaBusqueda = camposProducto.includes(textoNormalizado);
    }

    return pasaEstado && pasaCategoria && pasaBusqueda;
  });

  if (filtrados.length === 0) {
    const mensajeVacio = estadoNormalizado === "oferta" || estadoNormalizado === "ofertas"
      ? "No hay productos en oferta en esta combinación por el momento."
      : "No hay productos en esta combinación por el momento.";
    grilla.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--texto-secundario);">${mensajeVacio}</p>`;
    return;
  }

  grilla.innerHTML = filtrados
    .map((prod, idx) => construirHTMLTarjeta(prod, false, idx < 4))
    .join("");
  enlazarEventosTarjetas(grilla);
}

function activarFiltroEstado(valorFiltro) {
  botonesFiltro.forEach(b => {
    b.classList.toggle("activo", b.dataset.filtro === valorFiltro);
  });
  renderizarProductos(valorFiltro, filtroCategoriaActual);
}

botonesFiltro.forEach(btn => {
  btn.addEventListener("click", () => {
    activarFiltroEstado(btn.dataset.filtro);
  });
});

if (btnVerTodasOfertas) {
  btnVerTodasOfertas.addEventListener("click", () => {
    activarFiltroEstado("oferta");
    const barra = document.querySelector(".barra-filtros");
    if (barra) {
      barra.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

botonesCategoria.forEach(btn => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.categoria;
    const yaEstabaActiva = btn.classList.contains("activo");

    if (cat === "mates") {
      if (yaEstabaActiva) {
        subBarraMatesAbierta = !subBarraMatesAbierta;
        actualizarVisibilidadSubBarras();
        return;
      }
      subBarraMatesAbierta = true;
      subBarraBombillasAbierta = false;
      botonesSubCategoria.forEach((sb, idx) => sb.classList.toggle("activo", idx === 0));
    } else if (cat === "bombillas y bombillones") {
      if (yaEstabaActiva) {
        subBarraBombillasAbierta = !subBarraBombillasAbierta;
        actualizarVisibilidadSubBarras();
        return;
      }
      subBarraBombillasAbierta = true;
      subBarraMatesAbierta = false;
      botonesSubBombilla.forEach((sb, idx) => sb.classList.toggle("activo", idx === 0));
    } else {
      subBarraMatesAbierta = false;
      subBarraBombillasAbierta = false;
    }

    botonesCategoria.forEach(b => b.classList.remove("activo"));
    btn.classList.add("activo");
    renderizarProductos(filtroEstadoActual, cat);
  });
});

botonesSubCategoria.forEach(btn => {
  btn.addEventListener("click", () => {
    botonesSubCategoria.forEach(b => b.classList.remove("activo"));
    btn.classList.add("activo");

    subBarraMatesAbierta = true;
    subBarraBombillasAbierta = false;

    botonesCategoria.forEach(b => {
      b.classList.toggle("activo", b.dataset.categoria === "mates");
    });

    renderizarProductos(filtroEstadoActual, btn.dataset.subcategoria);
  });
});

botonesSubBombilla.forEach(btn => {
  btn.addEventListener("click", () => {
    botonesSubBombilla.forEach(b => b.classList.remove("activo"));
    btn.classList.add("activo");

    subBarraBombillasAbierta = true;
    subBarraMatesAbierta = false;

    botonesCategoria.forEach(b => {
      b.classList.toggle("activo", b.dataset.categoria === "bombillas y bombillones");
    });

    renderizarProductos(filtroEstadoActual, btn.dataset.subbombilla);
  });
});

renderizarProductos();
actualizarUIcarrito();

function actualizarEstadoBotonLimpiar() {
  if (!btnLimpiarBusqueda) return;
  btnLimpiarBusqueda.classList.toggle("visible", Boolean(textoBusquedaActual.trim()));
}

if (inputBuscador) {
  inputBuscador.addEventListener("input", (e) => {
    textoBusquedaActual = e.target.value || "";
    actualizarEstadoBotonLimpiar();
    renderizarProductos(filtroEstadoActual, filtroCategoriaActual);
  });
}

if (btnLimpiarBusqueda) {
  btnLimpiarBusqueda.addEventListener("click", () => {
    textoBusquedaActual = "";
    if (inputBuscador) {
      inputBuscador.value = "";
      inputBuscador.focus();
    }
    actualizarEstadoBotonLimpiar();
    renderizarProductos(filtroEstadoActual, filtroCategoriaActual);
  });
}

const btnIrArriba = document.getElementById("btn-ir-arriba");

function actualizarBotonIrArriba() {
  if (!btnIrArriba) return;
  const posicionActual = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
  btnIrArriba.classList.toggle("oculto", posicionActual < 350);
}

if (btnIrArriba) {
  window.addEventListener("scroll", actualizarBotonIrArriba, { passive: true });
  actualizarBotonIrArriba();

  btnIrArriba.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}