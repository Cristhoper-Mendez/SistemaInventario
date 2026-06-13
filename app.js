/* ============================================================
   Sistema de Gestión de Pedidos e Inventarios — MVP demo
   Vanilla JS + Bootstrap. Datos de ejemplo en memoria.
   ============================================================ */

/* ---------- Estados del pedido (flujo de seguimiento) ---------- */
const ESTADOS = [
  { id: "recibido",  nombre: "Recibido",   chip: "chip-recibido",  dot: "var(--st-recibido)" },
  { id: "diseno",    nombre: "En diseño",  chip: "chip-diseno",    dot: "var(--st-diseno)" },
  { id: "produccion",nombre: "En producción", chip: "chip-prod",   dot: "var(--st-prod)" },
  { id: "listo",     nombre: "Listo",      chip: "chip-listo",     dot: "var(--st-listo)" },
  { id: "entregado", nombre: "Entregado",  chip: "chip-entregado", dot: "var(--st-entregado)" },
];
const estadoIdx = id => ESTADOS.findIndex(e => e.id === id);

/* ---------- Datos de ejemplo: pedidos ----------
   Cada pedido puede incluir varios productos en `items`.            */
let PEDIDOS = [
  { id: "P-1042", cliente: "Ferretería El Tornillo",
    items: [
      { producto: "Camisetas estampadas DTF", cant: 50, unidad: "uds" },
      { producto: "Tazas sublimadas 11 oz",   cant: 50, unidad: "uds" },
    ],
    spec: "Logo full-color al frente, talla surtida (S–XL). Color base: blanco. Tazas a juego con el mismo diseño.",
    fecha: "2026-06-10", precio: 587.00, estado: "recibido", asignado: "Sin asignar", anticipo: true },
  { id: "P-1041", cliente: "Clínica Dental Sonríe",
    items: [{ producto: "Banner lona 3×1 m", cant: 2, unidad: "uds" }],
    spec: "Impresión a 1440 dpi, ojetes cada 50 cm, refuerzo en bordes. En espera de aprobación del arte por el cliente.",
    fecha: "2026-06-09", precio: 78.00, estado: "diseno", asignado: "Karla M.", anticipo: false },
  { id: "P-1039", cliente: "Cafetería La Esquina",
    items: [{ producto: "Tazas sublimadas 11 oz", cant: 36, unidad: "uds" }],
    spec: "Diseño envolvente, color corporativo café/crema. Empaque en caja de cartón individual.",
    fecha: "2026-06-08", precio: 162.00, estado: "produccion", asignado: "Marvin R.", anticipo: true },
  { id: "P-1038", cliente: "Equipo Halcones FC",
    items: [
      { producto: "Gorras bordadas",        cant: 24, unidad: "uds" },
      { producto: "Camisetas polo bordadas", cant: 24, unidad: "uds" },
    ],
    spec: "Bordado frontal escudo, color negro/dorado. Polos a juego con logo en pecho izquierdo.",
    fecha: "2026-06-07", precio: 498.00, estado: "produccion", asignado: "Karla M.", anticipo: true },
  { id: "P-1036", cliente: "Boutique Aurora",
    items: [{ producto: "Vinil de corte para vidriera", cant: 1, unidad: "lote" }],
    spec: "Letras de corte vinil blanco mate, 4 frases. Instalación incluida (agendar con instaladores).",
    fecha: "2026-06-11", precio: 95.00, estado: "produccion", asignado: "Marvin R.", anticipo: false },
  { id: "P-1034", cliente: "Eventos Lúmina",
    items: [{ producto: "Llaveros acrílico impreso", cant: 100, unidad: "uds" }],
    spec: "Acrílico 3 mm, impresión doble cara, forma personalizada. Argolla metálica incluida.",
    fecha: "2026-06-06", precio: 150.00, estado: "listo", asignado: "Karla M.", anticipo: true },
  { id: "P-1033", cliente: "Transportes del Valle",
    items: [{ producto: "Camisetas polo bordadas", cant: 18, unidad: "uds" }],
    spec: "Polo gris Oxford, bordado logo en pecho izquierdo. Tallas según lista enviada por correo.",
    fecha: "2026-06-05", precio: 234.00, estado: "listo", asignado: "Marvin R.", anticipo: true },
  { id: "P-1030", cliente: "Heladería Polo Norte",
    items: [{ producto: "Stickers troquelados", cant: 500, unidad: "uds" }],
    spec: "Vinil brillante, troquel de contorno, laminado UV. Rollo de 500 unidades.",
    fecha: "2026-06-03", precio: 90.00, estado: "entregado", asignado: "Karla M.", anticipo: true },
  { id: "P-1028", cliente: "Inmobiliaria Costa",
    items: [{ producto: "Roll-up banner 80×200", cant: 3, unidad: "uds" }],
    spec: "Estructura de aluminio + impresión. Estuche de transporte incluido por unidad.",
    fecha: "2026-06-02", precio: 195.00, estado: "entregado", asignado: "Marvin R.", anticipo: true },
];

/* ---------- Datos de ejemplo: inventario ---------- */
const INVENTARIO = [
  { nombre: "Camisetas blancas algodón", cat: "Producto base", stock: 120, min: 60,  unidad: "uds" },
  { nombre: "Vinil textil DTF (rollo)",  cat: "Materia prima", stock: 8,   min: 10,  unidad: "m" },
  { nombre: "Tinta plastisol blanca",    cat: "Materia prima", stock: 2,   min: 4,   unidad: "gal" },
  { nombre: "Tazas sublimables 11 oz",   cat: "Producto base", stock: 64,  min: 48,  unidad: "uds" },
  { nombre: "Lona banner 13 oz (rollo)", cat: "Materia prima", stock: 35,  min: 15,  unidad: "m" },
  { nombre: "Hilo bordado dorado",       cat: "Materia prima", stock: 5,   min: 6,   unidad: "conos" },
  { nombre: "Acrílico 3 mm (plancha)",   cat: "Materia prima", stock: 22,  min: 8,   unidad: "uds" },
  { nombre: "Vinil de corte blanco mate",cat: "Materia prima", stock: 3,   min: 5,   unidad: "m" },
  { nombre: "Gorras lisas ajustables",   cat: "Producto base", stock: 90,  min: 40,  unidad: "uds" },
];

/* ---------- Catálogo de productos / costos ---------- */
const CATALOGO = [
  // Venta de productos promocionales
  { id: "taza",     nombre: "Tazas",                          grupo: "Venta de productos promocionales", mat: 1.80, mano: 0.90, ind: 0.30 },
  { id: "lapicero", nombre: "Lapiceros",                      grupo: "Venta de productos promocionales", mat: 0.35, mano: 0.15, ind: 0.08 },
  { id: "camiseta", nombre: "Camisetas",                      grupo: "Venta de productos promocionales", mat: 2.50, mano: 1.20, ind: 0.40 },
  // Diseño de
  { id: "valla",    nombre: "Vallas publicitarias",          grupo: "Diseño de", mat: 20.00, mano: 30.00, ind: 8.00 },
  { id: "vinil",    nombre: "Viniles",                        grupo: "Diseño de", mat: 4.00,  mano: 6.00,  ind: 1.00 },
  { id: "material", nombre: "Material gráfico para negocios",  grupo: "Diseño de", mat: 3.00,  mano: 12.00, ind: 2.00 },
];
/* Descuento por volumen */
const VOL_TIERS = [
  { min: 500, desc: 0.15 }, { min: 100, desc: 0.10 }, { min: 25, desc: 0.05 }, { min: 0, desc: 0 },
];
const volDesc = q => VOL_TIERS.find(t => q >= t.min).desc;

/* ---------- Cotizaciones recientes (Fase 2) ---------- */
const COTIZACIONES = [
  { id: "COT-0089", cliente: "Ferretería El Tornillo", prod: "Camisetas DTF ×50", total: 425.00, margen: 41, estado: "aprobada" },
  { id: "COT-0088", cliente: "Equipo Halcones FC",     prod: "Gorras bordadas ×24", total: 216.00, margen: 38, estado: "enviada" },
  { id: "COT-0087", cliente: "Inmobiliaria Costa",     prod: "Roll-up banner ×3",  total: 195.00, margen: 44, estado: "revision" },
  { id: "COT-0086", cliente: "Cafetería La Esquina",   prod: "Tazas sublimadas ×36", total: 162.00, margen: 47, estado: "aprobada" },
  { id: "COT-0085", cliente: "Boutique Aurora",        prod: "Vinil vidriera ×1",  total: 95.00,  margen: 22, estado: "borrador" },
];

/* ---------- Roles ---------- */
const ROLES = {
  recepcion: { nombre: "Recepcionista", user: "Andrea Gómez",  iniciales: "AG", verPrecios: true,  puedeCrear: true,  acceso: ["tablero", "inventario", "cotizacion"] },
  produccion:{ nombre: "Producción",    user: "Marvin Reyes",  iniciales: "MR", verPrecios: false, puedeCrear: false, acceso: ["tablero", "inventario"] },
  dueno:     { nombre: "Dueño",         user: "Carlos Méndez", iniciales: "CM", verPrecios: true,  puedeCrear: true,  acceso: ["tablero", "inventario", "cotizacion", "reportes"] },
};
let rolActual = "recepcion";
let vistaActual = "tablero";
let repCharts = [];

/* ============================================================
   LOGIN
   ============================================================ */
function initLogin() {
  document.querySelectorAll(".role-option").forEach(opt => {
    opt.addEventListener("click", () => {
      document.querySelectorAll(".role-option").forEach(o => o.classList.remove("active"));
      opt.classList.add("active");
      rolActual = opt.dataset.role;
    });
  });
  document.getElementById("btn-login").addEventListener("click", entrar);
}
function entrar() {
  document.getElementById("login-screen").classList.add("app-hidden");
  document.getElementById("app").classList.remove("app-hidden");
  syncRoleSwitch();
  render();
}
function cerrarSesion() {
  document.getElementById("app").classList.add("app-hidden");
  document.getElementById("login-screen").classList.remove("app-hidden");
}

/* ============================================================
   NAVEGACIÓN / ROL
   ============================================================ */
function setVista(v) {
  vistaActual = v;
  document.querySelectorAll(".nav-item[data-view]").forEach(n =>
    n.classList.toggle("active", n.dataset.view === v));
  render();
}
function setRol(r) {
  rolActual = r;
  syncRoleSwitch();
  render();
}
function syncRoleSwitch() {
  document.querySelectorAll(".role-switch button").forEach(b =>
    b.classList.toggle("active", b.dataset.role === rolActual));
  const rol = ROLES[rolActual];
  document.getElementById("u-name").textContent = rol.user;
  document.getElementById("u-role").textContent = rol.nombre;
  document.getElementById("u-avatar").textContent = rol.iniciales;
}

/* ============================================================
   RENDER PRINCIPAL
   ============================================================ */
function render() {
  // limpiar gráficos previos para evitar fugas
  repCharts.forEach(c => { try { c.destroy(); } catch (e) {} });
  repCharts = [];

  const main = document.getElementById("view-root");
  const rol = ROLES[rolActual];

  // control de acceso por rol
  if (!rol.acceso.includes(vistaActual)) {
    main.innerHTML = renderDenied(vistaActual);
    return;
  }

  if (vistaActual === "tablero")          main.innerHTML = renderTablero();
  else if (vistaActual === "inventario")  main.innerHTML = renderInventario();
  else if (vistaActual === "cotizacion")  { main.innerHTML = renderCotizacion(); initCotizacion(); }
  else if (vistaActual === "reportes")    { main.innerHTML = renderReportes(); initReportes(); }
  attachBoardEvents();
  syncNavAccess();
}

/* Atenuar en el menú las vistas sin acceso para el rol actual */
function syncNavAccess() {
  const rol = ROLES[rolActual];
  document.querySelectorAll(".nav-item[data-view]").forEach(n => {
    const ok = rol.acceso.includes(n.dataset.view);
    n.classList.toggle("no-access", !ok);
    n.style.opacity = ok ? "" : ".45";
  });
}

/* Acceso denegado según rol */
function renderDenied(v) {
  const titulos = { cotizacion: "Cotización y costeo", reportes: "Reportes y administración" };
  const permitidos = Object.values(ROLES).filter(r => r.acceso.includes(v)).map(r => r.nombre);
  return `
    <div class="denied">
      <div class="d-ico">🔒</div>
      <h2>Acceso restringido</h2>
      <p>El módulo <b>${titulos[v] || v}</b> no está disponible para el rol <b>${ROLES[rolActual].nombre}</b>. Esta es justamente la separación de niveles de acceso del sistema.</p>
      <div class="roles-ok">
        <span style="background:var(--surface-2);color:var(--muted)">Disponible para:</span>
        ${permitidos.map(p => `<span>${p}</span>`).join("")}
      </div>
    </div>`;
}

/* ---------- Helpers ---------- */
const fmtFecha = iso => {
  const [y, m, d] = iso.split("-");
  const meses = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
  return `${parseInt(d)} ${meses[parseInt(m) - 1]}`;
};
const HOY = new Date("2026-06-08");
const diasPara = iso => Math.round((new Date(iso) - HOY) / 86400000);
const money = n => "$" + n.toFixed(2);

/* ============================================================
   VISTA: TABLERO KANBAN
   ============================================================ */
function renderTablero() {
  const rol = ROLES[rolActual];
  const visibles = rolActual === "produccion"
    ? PEDIDOS.filter(p => p.estado !== "entregado")  // producción ve trabajo activo
    : PEDIDOS;

  const porEstado = e => visibles.filter(p => p.estado === e);
  const total = visibles.length;
  const enProd = porEstado("produccion").length;
  const listos = porEstado("listo").length;
  const urgentes = visibles.filter(p => p.estado !== "entregado" && diasPara(p.fecha) <= 2).length;

  const kpis = `
    <div class="kpi-row">
      <div class="kpi"><div class="k-val">${total}</div><div class="k-lbl"><span class="dot" style="background:var(--primary)"></span>Pedidos activos</div></div>
      <div class="kpi"><div class="k-val">${enProd}</div><div class="k-lbl"><span class="dot" style="background:var(--st-prod)"></span>En producción</div></div>
      <div class="kpi"><div class="k-val">${listos}</div><div class="k-lbl"><span class="dot" style="background:var(--st-listo)"></span>Listos p/ entrega</div></div>
      <div class="kpi"><div class="k-val" style="color:${urgentes ? 'var(--danger)' : 'inherit'}">${urgentes}</div><div class="k-lbl"><span class="dot" style="background:var(--danger)"></span>Entrega ≤ 2 días</div></div>
    </div>`;

  const estadosVisibles = ESTADOS
    .filter(e => !(rolActual === "produccion" && e.id === "entregado"));
  const cols = estadosVisibles
    .map(e => {
      const items = porEstado(e.id);
      return `
      <div class="col" data-estado="${e.id}">
        <div class="col-head">
          <span class="c-dot" style="background:${e.dot}"></span>
          <span class="c-name">${e.nombre}</span>
          <span class="c-count">${items.length}</span>
        </div>
        ${items.map(p => cardPedido(p, rol)).join("")}
      </div>`;
    }).join("");

  const accionNuevo = rol.puedeCrear
    ? `<button class="btn btn-primary" onclick="abrirNuevo()">+ Nuevo pedido</button>` : "";

  const subtitulo = rolActual === "produccion"
    ? "Pedidos asignados al taller. Arrastrá una tarjeta para actualizar su estado."
    : "Seguimiento de todos los pedidos en tiempo real. Arrastrá entre columnas para cambiar el estado.";

  return `
    <div class="page-head">
      <div>
        <h1>Tablero de pedidos</h1>
        <div class="sub">${subtitulo}</div>
      </div>
      <div class="d-flex gap-2 align-items-center">${accionNuevo}</div>
    </div>
    ${kpis}
    <div class="drag-hint">↔ Arrastrá las tarjetas entre columnas para cambiar el estado del pedido</div>
    <div class="board" style="--board-cols:${estadosVisibles.length}">${cols}</div>`;
}

function cardPedido(p, rol) {
  const est = ESTADOS[estadoIdx(p.estado)];
  const dias = diasPara(p.fecha);
  const urgente = p.estado !== "entregado" && dias <= 2;
  const fechaCls = urgente ? "due-soon" : "";
  const fechaTxt = dias < 0 ? "Vencido" : dias === 0 ? "Hoy" : `Entrega ${fmtFecha(p.fecha)}`;
  const precio = rol.verPrecios ? `<span class="cp-price">${money(p.precio)}</span>` : `<span title="Solo visible para recepción/dueño">🔒 —</span>`;
  const multi = p.items.length > 1;
  const prodLabel = multi
    ? `${p.items[0].producto}<span class="cp-more">+${p.items.length - 1}</span>`
    : p.items[0].producto;
  const qtyLabel = multi
    ? `${p.items.length} productos`
    : `${p.items[0].cant} ${p.items[0].unidad}`;
  return `
    <div class="card-p" draggable="true" data-id="${p.id}" onclick="abrirDetalle('${p.id}')">
      <div class="cp-top">
        <span class="cp-id mono">${p.id}</span>
        <span class="chip ${est.chip}">${est.nombre}</span>
      </div>
      <div class="cp-prod">${prodLabel}</div>
      <div class="cp-client">${p.cliente}</div>
      <div class="cp-meta">
        <span class="qty">${qtyLabel}</span>
        <span class="${fechaCls}">📅 ${fechaTxt}</span>
        ${precio}
      </div>
    </div>`;
}

/* ---------- Drag & drop ---------- */
let dragId = null;
function attachBoardEvents() {
  document.querySelectorAll(".card-p").forEach(card => {
    card.addEventListener("dragstart", e => {
      dragId = card.dataset.id; card.classList.add("dragging"); e.stopPropagation();
    });
    card.addEventListener("dragend", () => { dragId = null; card.classList.remove("dragging"); });
  });
  document.querySelectorAll(".col").forEach(col => {
    col.addEventListener("dragover", e => { e.preventDefault(); col.classList.add("drag-over"); });
    col.addEventListener("dragleave", () => col.classList.remove("drag-over"));
    col.addEventListener("drop", e => {
      e.preventDefault(); col.classList.remove("drag-over");
      if (!dragId) return;
      const p = PEDIDOS.find(x => x.id === dragId);
      if (p && p.estado !== col.dataset.estado) { p.estado = col.dataset.estado; render(); }
    });
  });
}

/* ============================================================
   DETALLE DE PEDIDO (modal)
   ============================================================ */
function abrirDetalle(id) {
  const p = PEDIDOS.find(x => x.id === id);
  const rol = ROLES[rolActual];
  const cur = estadoIdx(p.estado);
  const esFinal = cur === ESTADOS.length - 1; // pedido entregado: el flujo está completo
  const tl = ESTADOS.map((e, i) => {
    const completo = i < cur || (i === cur && esFinal);
    const cls = completo ? "done" : i === cur ? "current" : "pending";
    const ico = completo ? "✓" : i === cur ? "●" : i + 1;
    return `<div class="tl-step ${cls}"><div class="tl-dot">${ico}</div><div class="tl-name">${e.nombre}</div></div>`;
  }).join("");

  const precioRow = rol.verPrecios ? `
      <div class="detail-item"><div class="d-lbl">Precio acordado</div><div class="d-val">${money(p.precio)}</div></div>
      <div class="detail-item">
        <div class="d-lbl">Anticipo 50% · ${money(p.precio * 0.5)}</div>
        <div class="d-val">${p.anticipo ? "✅ Recibido" : "⏳ Pendiente"}</div>
        <button type="button" class="btn-anticipo ${p.anticipo ? "is-recibido" : ""}" onclick="toggleAnticipo('${p.id}')">
          ${p.anticipo ? "Marcar como pendiente" : "Marcar como recibido"}
        </button>
      </div>`
    : `<div class="detail-item detail-full"><div class="spec-box" style="background:var(--surface-2)">🔒 La información de precios y anticipos solo es visible para Recepción y Dueño.</div></div>`;

  const puedeAvanzar = cur < ESTADOS.length - 1;
  const btnAvanzar = puedeAvanzar
    ? `<button class="btn btn-primary" onclick="avanzarEstado('${p.id}')">Avanzar a “${ESTADOS[cur + 1].nombre}” →</button>`
    : `<span class="alert-pill alert-ok">✓ Pedido entregado</span>`;

  const tituloProd = p.items.length > 1 ? `${p.items.length} productos` : p.items[0].producto;
  const itemsHTML = p.items.map(it => `
    <div class="ped-item">
      <span class="pi-name">${it.producto}</span>
      <span class="pi-qty">${it.cant} ${it.unidad}</span>
    </div>`).join("");

  document.getElementById("detalle-body").innerHTML = `
    <div class="d-flex align-items-center justify-content-between mb-1">
      <span class="cp-id mono" style="font-size:13px">${p.id}</span>
      <span class="chip ${ESTADOS[cur].chip}">${ESTADOS[cur].nombre}</span>
    </div>
    <h4 style="font-weight:800;letter-spacing:-.02em;margin-bottom:4px">${tituloProd}</h4>
    <div class="text-muted mb-4" style="font-size:14px">${p.cliente}</div>

    <div class="nav-label" style="padding:0 0 12px">Seguimiento</div>
    <div class="timeline">${tl}</div>

    <div class="nav-label" style="padding:18px 0 12px">Productos (${p.items.length})</div>
    <div class="ped-items">${itemsHTML}</div>

    <div class="nav-label" style="padding:18px 0 12px">Detalles del pedido</div>
    <div class="detail-grid">
      <div class="detail-item"><div class="d-lbl">Fecha de entrega</div><div class="d-val">${fmtFecha(p.fecha)} 2026</div></div>
      <div class="detail-item"><div class="d-lbl">Asignado a</div><div class="d-val">${p.asignado}</div></div>
      <div class="detail-item"><div class="d-lbl">Días restantes</div><div class="d-val">${diasPara(p.fecha) < 0 ? "Vencido" : diasPara(p.fecha) + " días"}</div></div>
      ${precioRow}
      <div class="detail-item detail-full">
        <div class="d-lbl" style="margin-bottom:6px">Personalización / especificaciones</div>
        <div class="spec-box">${p.spec}</div>
      </div>
    </div>`;
  document.getElementById("detalle-footer").innerHTML = `
    <button class="btn btn-outline-secondary" data-bs-dismiss="modal">Cerrar</button>${btnAvanzar}`;
  bootstrap.Modal.getOrCreateInstance(document.getElementById("modal-detalle")).show();
}
function avanzarEstado(id) {
  const p = PEDIDOS.find(x => x.id === id);
  const cur = estadoIdx(p.estado);
  if (cur < ESTADOS.length - 1) { p.estado = ESTADOS[cur + 1].id; }
  bootstrap.Modal.getInstance(document.getElementById("modal-detalle")).hide();
  render();
}
function toggleAnticipo(id) {
  const p = PEDIDOS.find(x => x.id === id);
  p.anticipo = !p.anticipo;
  abrirDetalle(id); // re-renderiza el detalle con el nuevo estado
  showToast(p.anticipo ? `Anticipo del pedido ${id} marcado como recibido.` : `Anticipo del pedido ${id} marcado como pendiente.`, "ok");
}

/* ============================================================
   NUEVO PEDIDO (modal)
   ============================================================ */
/* Catálogo de productos disponibles en el formulario de pedido */
const PRODUCTOS_PEDIDO = [
  { grupo: "Venta de productos promocionales", items: ["Tazas", "Lapiceros", "Camisetas"] },
  { grupo: "Diseño de", items: ["Vallas publicitarias", "Viniles", "Material gráfico para negocios"] },
];
function productoOptionsHTML() {
  return `<option value="" disabled selected>Selecciona un producto…</option>` +
    PRODUCTOS_PEDIDO.map(g =>
      `<optgroup label="${g.grupo}">` +
      g.items.map(it => `<option>${it}</option>`).join("") +
      `</optgroup>`).join("");
}
function productLineHTML() {
  return `
    <div class="prod-line">
      <select name="producto" class="form-select" required>${productoOptionsHTML()}</select>
      <input name="cant" type="number" min="1" value="1" class="form-control" />
      <select name="unidad" class="form-select"><option>uds</option><option>lote</option><option>m</option></select>
      <button type="button" class="btn-remove-prod" title="Quitar producto" aria-label="Quitar producto">×</button>
    </div>`;
}
/* Deshabilita el botón de quitar cuando solo queda una línea */
function refreshRemoveButtons() {
  const lines = document.querySelectorAll("#prod-lines .prod-line");
  lines.forEach(l => { l.querySelector(".btn-remove-prod").disabled = lines.length === 1; });
}
function addProductLine() {
  document.getElementById("prod-lines").insertAdjacentHTML("beforeend", productLineHTML());
  refreshRemoveButtons();
}

function abrirNuevo() {
  const f = document.getElementById("form-nuevo");
  f.reset();
  document.getElementById("prod-lines").innerHTML = "";
  addProductLine();
  bootstrap.Modal.getOrCreateInstance(document.getElementById("modal-nuevo")).show();
}
function guardarNuevo() {
  const f = document.getElementById("form-nuevo");
  const cli = f.cliente.value.trim();
  const items = [...document.querySelectorAll("#prod-lines .prod-line")].map(l => ({
    producto: l.querySelector("[name=producto]").value.trim(),
    cant: parseInt(l.querySelector("[name=cant]").value) || 1,
    unidad: l.querySelector("[name=unidad]").value,
  })).filter(it => it.producto);
  if (!cli || !items.length) { f.reportValidity(); return; }
  const n = Math.max(...PEDIDOS.map(p => parseInt(p.id.split("-")[1]))) + 1;
  PEDIDOS.unshift({
    id: "P-" + n, cliente: cli, items,
    spec: f.spec.value.trim() || "Sin especificaciones adicionales.",
    fecha: f.fecha.value || "2026-06-15",
    precio: parseFloat(f.precio.value) || 0,
    estado: "recibido", asignado: "Sin asignar", anticipo: f.anticipo.checked,
  });
  bootstrap.Modal.getInstance(document.getElementById("modal-nuevo")).hide();
  if (vistaActual !== "tablero") setVista("tablero"); else render();
}

/* ============================================================
   VISTA: INVENTARIO
   ============================================================ */
function renderInventario() {
  const conAlerta = INVENTARIO.filter(i => i.stock <= i.min);
  const banner = conAlerta.length ? `
    <div class="inv-banner">⚠️ <span>${conAlerta.length} ${conAlerta.length === 1 ? "material está" : "materiales están"} en nivel bajo o agotándose. Anticipá la compra a proveedores.</span></div>` : "";

  const rows = INVENTARIO.map(i => {
    const ratio = Math.min(i.stock / (i.min * 2), 1);
    let estado, pill, barColor;
    if (i.stock <= i.min)       { estado = "Bajo";    pill = "alert-low";  barColor = "var(--danger)"; }
    else if (i.stock <= i.min * 1.3) { estado = "Por agotarse"; pill = "alert-warn"; barColor = "var(--warn)"; }
    else                        { estado = "OK";      pill = "alert-ok";   barColor = "var(--st-listo)"; }
    return `
      <tr class="${i.stock <= i.min ? "low-row" : ""}">
        <td><div class="inv-name">${i.nombre}</div><div class="inv-cat">${i.cat}</div></td>
        <td><span class="stock-num">${i.stock}</span> <span class="text-muted">${i.unidad}</span></td>
        <td class="text-muted">${i.min} ${i.unidad}</td>
        <td><div class="stock-bar"><span style="width:${ratio * 100}%;background:${barColor}"></span></div></td>
        <td><span class="alert-pill ${pill}">${i.stock <= i.min ? "⚠️ " : ""}${estado}</span></td>
      </tr>`;
  }).join("");

  return `
    <div class="page-head">
      <div>
        <h1>Inventario</h1>
        <div class="sub">Control de entradas y salidas de materia prima y producto base, con alertas de stock bajo.</div>
      </div>
      <button class="btn btn-outline-secondary" onclick="abrirMovimiento()">+ Registrar movimiento</button>
    </div>
    ${banner}
    <div class="inv-card">
      <table class="table table-inv align-middle">
        <thead><tr><th>Material</th><th>Stock actual</th><th>Stock mínimo</th><th>Nivel</th><th>Estado</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

/* ---------- Registrar movimiento de inventario (entrada / salida) ---------- */
function abrirMovimiento() {
  const f = document.getElementById("form-movimiento");
  f.reset();
  document.getElementById("mov-material").innerHTML = INVENTARIO
    .map((i, idx) => `<option value="${idx}">${i.nombre} — ${i.stock} ${i.unidad}</option>`).join("");
  f.tipo.value = "entrada";
  movPreview();
  bootstrap.Modal.getOrCreateInstance(document.getElementById("modal-movimiento")).show();
}

/* Vista previa del stock resultante mientras se llena el formulario */
function movPreview() {
  const f = document.getElementById("form-movimiento");
  const item = INVENTARIO[parseInt(f.material.value)];
  const host = document.getElementById("mov-preview");
  if (!item) { host.innerHTML = ""; return; }
  const cant = Math.max(0, parseInt(f.cant.value) || 0);
  const esSalida = f.tipo.value === "salida";
  const nuevo = item.stock + (esSalida ? -cant : cant);
  const insuf = esSalida && cant > item.stock;
  const bajo = !insuf && nuevo <= item.min;
  host.innerHTML = `
    <div class="mov-calc ${insuf ? "is-error" : ""}">
      <span>Stock actual: <b>${item.stock} ${item.unidad}</b></span>
      <span class="mov-arrow">→</span>
      <span>Nuevo stock: <b>${insuf ? "—" : nuevo + " " + item.unidad}</b></span>
    </div>
    ${insuf
      ? `<div class="mov-warn is-error">⚠️ No hay stock suficiente para esa salida (disponible: ${item.stock} ${item.unidad}).</div>`
      : bajo
        ? `<div class="mov-warn">⚠️ El stock quedará en nivel bajo (mínimo: ${item.min} ${item.unidad}).</div>`
        : ""}`;
}

function guardarMovimiento() {
  const f = document.getElementById("form-movimiento");
  const item = INVENTARIO[parseInt(f.material.value)];
  const cant = parseInt(f.cant.value) || 0;
  if (!item || cant < 1) { f.reportValidity(); return; }
  const esSalida = f.tipo.value === "salida";
  if (esSalida && cant > item.stock) {
    showToast(`No hay stock suficiente: solo quedan ${item.stock} ${item.unidad} de ${item.nombre}.`, "warn");
    return;
  }
  item.stock += esSalida ? -cant : cant;
  bootstrap.Modal.getInstance(document.getElementById("modal-movimiento")).hide();
  if (vistaActual !== "inventario") setVista("inventario"); else render();
  showToast(`${esSalida ? "Salida" : "Entrada"} de ${cant} ${item.unidad} registrada en ${item.nombre}.`, "ok");
}

/* ============================================================
   VISTA: COTIZACIÓN Y COSTEO (Fase 2)
   ============================================================ */
let cotState = { cliente: "", margen: 40, items: [{ prodId: "taza", cant: 50 }] };

/* Opciones del catálogo para un <select> de producto */
function cotProdOptions(selectedId) {
  const grupos = [...new Set(CATALOGO.map(p => p.grupo))];
  return grupos.map(g => `<optgroup label="${g}">` +
    CATALOGO.filter(p => p.grupo === g)
      .map(p => `<option value="${p.id}" ${p.id === selectedId ? "selected" : ""}>${p.nombre}</option>`).join("") +
    `</optgroup>`).join("");
}

function renderCotizacion() {
  const estLabel = { borrador: "Borrador", enviada: "Enviada", aprobada: "Aprobada", revision: "En revisión" };
  const estCls = { borrador: "be-borrador", enviada: "be-enviada", aprobada: "be-aprobada", revision: "be-revision" };
  const filas = COTIZACIONES.map(c => `
    <tr>
      <td class="mono">${c.id}</td>
      <td><b>${c.cliente}</b><div class="text-muted" style="font-size:12px">${c.prod}</div></td>
      <td class="mono">${money(c.total)}</td>
      <td>${c.margen}%</td>
      <td><span class="badge-estado ${estCls[c.estado]}">${estLabel[c.estado]}</span></td>
    </tr>`).join("");

  return `
    <div class="page-head">
      <div>
        <h1>Cotización y costeo</h1>
        <div class="sub">Estructura de costos por producto, márgenes y anticipo del 50%. Genera cotizaciones consistentes en segundos.</div>
      </div>
    </div>

    <div class="quote-layout">
      <div class="panel">
        <div class="panel-head">🧮 Calculadora de cotización</div>
        <div class="panel-body">
          <label class="form-label">Cliente</label>
          <input type="text" class="form-control mb-3" id="cot-cliente" placeholder="Nombre del cliente" value="${cotState.cliente}" oninput="cotState.cliente=this.value; this.classList.remove('is-invalid')" />

          <label class="form-label">Productos</label>
          <div class="cot-lines-head"><span>Producto</span><span>Cantidad</span><span></span></div>
          <div id="cot-lines"></div>
          <button type="button" class="btn-add-prod mb-3" id="btn-add-cot" onclick="addCotLine()">+ Agregar producto</button>

          <label class="form-label d-flex justify-content-between">Margen de ganancia <span class="text-muted" id="cot-margen-help"></span></label>
          <div class="range-row mb-1">
            <input type="range" min="10" max="70" step="1" id="cot-margen" value="${cotState.margen}" oninput="cotMargenChange()" />
            <span class="range-val" id="cot-margen-val">${cotState.margen}%</span>
          </div>
          <div class="text-muted" style="font-size:12px">Descuento por volumen aplicado automáticamente por producto: 25+ uds 5%, 100+ uds 10%, 500+ uds 15%.</div>
        </div>
      </div>

      <div class="panel ticket" id="cot-ticket"></div>
    </div>

    <div class="panel mt-4">
      <div class="panel-head">📄 Cotizaciones recientes</div>
      <table class="table cot-table align-middle mb-0">
        <thead><tr><th>N°</th><th>Cliente</th><th>Total</th><th>Margen</th><th>Estado</th></tr></thead>
        <tbody>${filas}</tbody>
      </table>
    </div>`;
}

/* Reconstruye las líneas de producto de la calculadora */
function renderCotLines() {
  const solo = cotState.items.length === 1;
  document.getElementById("cot-lines").innerHTML = cotState.items.map((it, idx) => `
    <div class="cot-line">
      <select class="form-select" onchange="cotLineChange(${idx},'prodId',this.value)">${cotProdOptions(it.prodId)}</select>
      <input type="number" min="1" class="form-control" value="${it.cant}" oninput="cotLineChange(${idx},'cant',this.value)" />
      <button type="button" class="btn-remove-prod" title="Quitar producto" onclick="removeCotLine(${idx})" ${solo ? "disabled" : ""}>×</button>
    </div>`).join("");
}
function cotLineChange(idx, field, val) {
  cotState.items[idx][field] = field === "cant" ? Math.max(1, parseInt(val) || 1) : val;
  renderTicket();
}
function addCotLine() {
  cotState.items.push({ prodId: CATALOGO[0].id, cant: 1 });
  renderCotLines();
  renderTicket();
}
function removeCotLine(idx) {
  if (cotState.items.length <= 1) return;
  cotState.items.splice(idx, 1);
  renderCotLines();
  renderTicket();
}
function cotMargenChange() {
  cotState.margen = parseInt(document.getElementById("cot-margen").value);
  document.getElementById("cot-margen-val").textContent = cotState.margen + "%";
  renderTicket();
}

function initCotizacion() { renderCotLines(); renderTicket(); }

/* ---------- Cálculo de la cotización (varios productos) ---------- */
function calcCot() {
  const items = cotState.items.map(it => {
    const p = CATALOGO.find(c => c.id === it.prodId);
    const q = Math.max(1, it.cant);
    const costoUnit = p.mat + p.mano + p.ind;
    const precioUnitBruto = costoUnit * (1 + cotState.margen / 100);
    const desc = volDesc(q);
    const precioUnit = precioUnitBruto * (1 - desc);
    const subtotal = precioUnitBruto * q;       // antes de descuento
    const descMonto = subtotal * desc;
    const total = precioUnit * q;
    const costoTotal = costoUnit * q;
    return { p, q, costoUnit, precioUnitBruto, desc, precioUnit, subtotal, descMonto, total, costoTotal };
  });
  const subtotal = items.reduce((s, i) => s + i.subtotal, 0);
  const descMonto = items.reduce((s, i) => s + i.descMonto, 0);
  const total = items.reduce((s, i) => s + i.total, 0);
  const costoTotal = items.reduce((s, i) => s + i.costoTotal, 0);
  const margenReal = total > 0 ? Math.round((total - costoTotal) / total * 100) : 0;
  return { items, subtotal, descMonto, total, costoTotal, anticipo: total * 0.5, margenReal };
}

function renderTicket() {
  const c = calcCot();
  let flagCls = "alert-ok", flagTxt = "Margen saludable";
  if (c.margenReal < 25) { flagCls = "alert-low"; flagTxt = "Margen bajo — revisar"; }
  else if (c.margenReal < 35) { flagCls = "alert-warn"; flagTxt = "Margen ajustado"; }
  const grande = c.total >= 400;

  const lineas = c.items.map(it => `
    <div class="ticket-item">
      <div class="ti-head">
        <span class="ti-name">${it.p.nombre}</span>
        <span class="ti-total">${money(it.total)}</span>
      </div>
      <div class="ti-sub">
        ${it.q} uds × ${money(it.precioUnit)} · costo unit. ${money(it.costoUnit)}
        ${it.desc > 0 ? `<span class="ti-desc">−${(it.desc*100)}% vol.</span>` : ""}
      </div>
    </div>`).join("");

  document.getElementById("cot-ticket").innerHTML = `
    <div class="panel-head">Resumen de costeo</div>
    <div class="panel-body">
      <div class="ticket-sub mb-3">${c.items.length} ${c.items.length === 1 ? "producto" : "productos"} · margen aplicado ${cotState.margen}%</div>

      ${lineas}

      <div class="cost-line muted"><span class="cl-lbl">Subtotal (lista)</span><span class="cl-val">${money(c.subtotal)}</span></div>
      ${c.descMonto > 0 ? `<div class="cost-line discount"><span class="cl-lbl">Descuento por volumen</span><span class="cl-val">−${money(c.descMonto)}</span></div>` : ""}

      <div class="cost-total">
        <div><div class="t-lbl">TOTAL</div></div>
        <div class="t-val">${money(c.total)}</div>
      </div>

      <div class="anticipo-box">
        <span class="a-lbl">Anticipo 50% al confirmar</span>
        <span class="a-val">${money(c.anticipo)}</span>
      </div>

      <div class="d-flex align-items-center justify-content-between mt-3">
        <span class="alert-pill ${flagCls}">${flagTxt} · ${c.margenReal.toFixed(0)}%</span>
        ${grande ? `<span class="badge-estado be-revision">Requiere aprobación del dueño</span>` : ""}
      </div>

      <div class="d-flex gap-2 mt-3">
        <button class="btn btn-outline-secondary flex-fill" onclick="guardarBorrador()">Guardar borrador</button>
        <button class="btn btn-primary flex-fill" onclick="generarCotizacion()">Generar cotización</button>
      </div>
    </div>`;
}

/* Etiqueta corta de los productos para la tabla de cotizaciones recientes */
function cotProdLabel(c) {
  if (c.items.length === 1) return `${c.items[0].p.nombre} ×${c.items[0].q}`;
  return `${c.items.length} productos · ${c.items.reduce((s, i) => s + i.q, 0)} uds`;
}

function nextCotId() {
  const num = Math.max(...COTIZACIONES.map(c => parseInt(c.id.split("-")[1]))) + 1;
  return "COT-" + String(num).padStart(4, "0");
}

function validarCliente() {
  const inp = document.getElementById("cot-cliente");
  if (!cotState.cliente.trim()) {
    inp.classList.add("is-invalid"); inp.focus();
    showToast("Ingresá el nombre del cliente para continuar.", "warn");
    return false;
  }
  return true;
}

function guardarBorrador() {
  if (!validarCliente()) return;
  const c = calcCot();
  COTIZACIONES.unshift({ id: nextCotId(), cliente: cotState.cliente.trim(), prod: cotProdLabel(c), total: c.total, margen: c.margenReal, estado: "borrador" });
  render();
  showToast("Borrador guardado en cotizaciones recientes.", "ok");
}

function generarCotizacion() {
  if (!validarCliente()) return;
  const c = calcCot();
  const id = nextCotId();
  generarPDF(id, c);
  COTIZACIONES.unshift({ id, cliente: cotState.cliente.trim(), prod: cotProdLabel(c), total: c.total, margen: c.margenReal, estado: "enviada" });
  render();
  showToast(`Cotización ${id} generada — PDF descargado.`, "ok");
}

function fechaLarga(d) {
  const meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  return `${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;
}

/* ---------- Documento PDF (cotización formal) ---------- */
function generarPDF(id, c) {
  const cliente = cotState.cliente.trim();
  const fecha = fechaLarga(HOY);
  const venc = new Date(HOY); venc.setDate(venc.getDate() + 15);
  const stage = document.createElement("div");
  stage.style.cssText = "position:fixed;left:-10000px;top:0;";
  stage.innerHTML = `
    <div style="width:760px;padding:50px 52px;background:#fff;font-family:'Plus Jakarta Sans',sans-serif;color:#16181d;box-sizing:border-box">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:24px;border-bottom:2px solid #16181d">
        <div style="display:flex;gap:13px;align-items:center">
          <div style="width:46px;height:46px;border-radius:11px;background:#4b57d6;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px">GP</div>
          <div>
            <div style="font-weight:800;font-size:18px;letter-spacing:-.02em">Gestión de Pedidos</div>
            <div style="font-size:12px;color:#767b85">Taller de productos promocionales</div>
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-weight:800;font-size:22px;letter-spacing:-.02em;color:#4b57d6">COTIZACIÓN</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:13px;margin-top:2px">${id}</div>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;margin:24px 0 28px">
        <div>
          <div style="font-size:10.5px;font-weight:700;color:#767b85;text-transform:uppercase;letter-spacing:.05em;margin-bottom:5px">Cliente</div>
          <div style="font-weight:700;font-size:16px">${cliente}</div>
        </div>
        <div style="text-align:right;font-size:13px;color:#3d4148">
          <div><b>Fecha:</b> ${fecha}</div>
          <div style="margin-top:3px"><b>Válida hasta:</b> ${fechaLarga(venc)}</div>
        </div>
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:13.5px">
        <thead>
          <tr style="background:#f3f2ee;color:#767b85;text-transform:uppercase;font-size:10.5px;letter-spacing:.04em">
            <th style="text-align:left;padding:11px 14px;border-radius:8px 0 0 8px">Concepto</th>
            <th style="text-align:center;padding:11px 14px">Cantidad</th>
            <th style="text-align:right;padding:11px 14px">P. unitario</th>
            <th style="text-align:right;padding:11px 14px;border-radius:0 8px 8px 0">Importe</th>
          </tr>
        </thead>
        <tbody>
          ${c.items.map(it => `
          <tr style="border-bottom:1px solid #efeee9">
            <td style="padding:14px;font-weight:700">${it.p.nombre}<div style="font-weight:500;color:#767b85;font-size:12px;margin-top:2px">Incluye diseño y producción</div></td>
            <td style="text-align:center;padding:14px">${it.q}</td>
            <td style="text-align:right;padding:14px;font-family:'JetBrains Mono',monospace">$${it.precioUnitBruto.toFixed(2)}</td>
            <td style="text-align:right;padding:14px;font-family:'JetBrains Mono',monospace">$${it.subtotal.toFixed(2)}</td>
          </tr>`).join("")}
        </tbody>
      </table>

      <div style="display:flex;justify-content:flex-end;margin-top:18px">
        <div style="width:300px;font-size:13.5px">
          <div style="display:flex;justify-content:space-between;padding:7px 0;color:#3d4148"><span>Subtotal</span><span style="font-family:'JetBrains Mono',monospace">$${c.subtotal.toFixed(2)}</span></div>
          ${c.descMonto > 0 ? `<div style="display:flex;justify-content:space-between;padding:7px 0;color:#228a6a;font-weight:700"><span>Descuento por volumen</span><span style="font-family:'JetBrains Mono',monospace">−$${c.descMonto.toFixed(2)}</span></div>` : ""}
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;margin-top:8px;background:#16181d;color:#fff;border-radius:10px">
            <span style="font-weight:700">TOTAL</span><span style="font-weight:800;font-size:20px;font-family:'JetBrains Mono',monospace">$${c.total.toFixed(2)}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:11px 14px;margin-top:8px;background:#eceef9;color:#3c47bd;border-radius:10px">
            <span style="font-weight:700;font-size:12.5px">Anticipo 50% al confirmar</span><span style="font-weight:800;font-family:'JetBrains Mono',monospace">$${c.anticipo.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div style="margin-top:36px;padding-top:18px;border-top:1px solid #e7e6e1;font-size:11.5px;color:#767b85;line-height:1.6">
        <b style="color:#3d4148">Condiciones:</b> Precios en USD. Esta cotización es válida por 15 días. Se requiere un anticipo del 50% para iniciar producción; el saldo se cancela contra entrega. El anticipo no es reembolsable una vez iniciado el trabajo. Tiempos de entrega sujetos a confirmación según volumen.
      </div>
      <div style="margin-top:14px;font-size:11px;color:#a0a4ac;text-align:center">Documento generado por el Sistema de Gestión de Pedidos e Inventarios · Demo conceptual</div>
    </div>`;
  document.body.appendChild(stage);
  if (typeof html2pdf === "undefined") { stage.remove(); return; }
  html2pdf().set({
    margin: 0, filename: id + ".pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, backgroundColor: "#ffffff" },
    jsPDF: { unit: "pt", format: "a4", orientation: "portrait" },
  }).from(stage.firstElementChild).save().then(() => stage.remove()).catch(() => stage.remove());
}

/* ---------- Toast ---------- */
function showToast(msg, tipo) {
  let host = document.getElementById("toast-host");
  if (!host) { host = document.createElement("div"); host.id = "toast-host"; document.body.appendChild(host); }
  const t = document.createElement("div");
  t.className = "app-toast " + (tipo === "warn" ? "toast-warn" : "toast-ok");
  t.innerHTML = `<span>${tipo === "warn" ? "⚠️" : "✅"}</span> ${msg}`;
  host.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 250); }, 3200);
}

/* ============================================================
   VISTA: REPORTES Y ADMINISTRACIÓN (Fase 2 · solo Dueño)
   ============================================================ */
function renderReportes() {
  return `
    <div class="page-head">
      <div>
        <h1>Reportes y administración</h1>
        <div class="sub">Panel del dueño: rentabilidad, márgenes por trabajo y desempeño operativo del taller.</div>
      </div>
      <div class="role-switch" style="background:var(--surface-2)"><button class="active">Junio 2026</button></div>
    </div>

    <div class="kpi-row">
      <div class="kpi rep-kpi"><div class="k-val">$2,340</div><div class="k-lbl">Ventas del mes</div><div class="k-trend trend-up">▲ 18% vs. mayo</div></div>
      <div class="kpi rep-kpi"><div class="k-val">41%</div><div class="k-lbl">Margen promedio</div><div class="k-trend trend-up">▲ 3 pts</div></div>
      <div class="kpi rep-kpi"><div class="k-val">23</div><div class="k-lbl">Pedidos completados</div><div class="k-trend trend-up">▲ 5 pedidos</div></div>
      <div class="kpi rep-kpi"><div class="k-val">$101</div><div class="k-lbl">Ticket promedio</div><div class="k-trend trend-down">▼ 4%</div></div>
    </div>

    <div class="rep-grid">
      <div class="rep-row-2">
        <div class="panel"><div class="panel-head">📈 Ventas mensuales (USD)</div><div class="panel-body"><div class="chart-box"><canvas id="ch-ventas"></canvas></div></div></div>
        <div class="panel"><div class="panel-head">🧩 Pedidos por estado</div><div class="panel-body"><div class="chart-box"><canvas id="ch-estados"></canvas></div></div></div>
      </div>
      <div class="rep-row-eq">
        <div class="panel"><div class="panel-head">💵 Rentabilidad por categoría</div><div class="panel-body"><div class="chart-box sm"><canvas id="ch-rent"></canvas></div></div></div>
        <div class="panel">
          <div class="panel-head">🏷️ Márgenes por trabajo</div>
          <table class="table cot-table align-middle mb-0">
            <thead><tr><th>Trabajo</th><th>Precio</th><th>Costo</th><th>Margen</th></tr></thead>
            <tbody>
              ${[
                ["Camisetas DTF ×50", 425, 252, "good"],
                ["Tazas sublimadas ×36", 162, 86, "good"],
                ["Gorras bordadas ×24", 216, 134, "mid"],
                ["Vinil vidriera ×1", 95, 74, "low"],
                ["Polos bordados ×18", 234, 132, "good"],
              ].map(([t, pr, co, m]) => {
                const pct = Math.round((pr - co) / pr * 100);
                const cls = m === "good" ? "margin-good" : m === "mid" ? "margin-mid" : "margin-low";
                return `<tr><td><b>${t}</b></td><td class="mono">${money(pr)}</td><td class="mono text-muted">${money(co)}</td><td class="${cls}">${pct}%</td></tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
}

function initReportes() {
  if (typeof Chart === "undefined") return;
  Chart.defaults.font.family = "Plus Jakarta Sans";
  Chart.defaults.color = "#767b85";
  const primary = "#4b57d6", prod = "#3a6fd0", recibido = "#c2871f", diseno = "#8a4fce", listo = "#228a6a", entregado = "#9aa0aa";

  repCharts.push(new Chart(document.getElementById("ch-ventas"), {
    type: "bar",
    data: {
      labels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"],
      datasets: [{ label: "Ventas", data: [1280, 1510, 1340, 1720, 1980, 2340], backgroundColor: primary, borderRadius: 6, maxBarThickness: 38 }],
    },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, grid: { color: "#efeee9" }, ticks: { callback: v => "$" + v } }, x: { grid: { display: false } } } },
  }));

  repCharts.push(new Chart(document.getElementById("ch-estados"), {
    type: "doughnut",
    data: { labels: ["Recibido", "En diseño", "En producción", "Listo", "Entregado"],
      datasets: [{ data: [1, 1, 3, 2, 2], backgroundColor: [recibido, diseno, prod, listo, entregado], borderWidth: 0 }] },
    options: { maintainAspectRatio: false, cutout: "62%", plugins: { legend: { position: "bottom", labels: { boxWidth: 10, boxHeight: 10, padding: 14, usePointStyle: true } } } },
  }));

  repCharts.push(new Chart(document.getElementById("ch-rent"), {
    type: "bar",
    data: { labels: ["Camisetas", "Tazas", "Gorras", "Banners", "Llaveros"],
      datasets: [{ label: "Margen %", data: [41, 47, 38, 44, 35], backgroundColor: listo, borderRadius: 6, maxBarThickness: 30 }] },
    options: { indexAxis: "y", maintainAspectRatio: false, plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true, max: 60, grid: { color: "#efeee9" }, ticks: { callback: v => v + "%" } }, y: { grid: { display: false } } } },
  }));
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initLogin();
  document.querySelectorAll(".nav-item[data-view]").forEach(n =>
    n.addEventListener("click", () => { if (!n.classList.contains("locked")) setVista(n.dataset.view); }));
  document.querySelectorAll(".role-switch button").forEach(b =>
    b.addEventListener("click", () => setRol(b.dataset.role)));
  document.getElementById("btn-logout").addEventListener("click", cerrarSesion);
  document.getElementById("btn-guardar-nuevo").addEventListener("click", guardarNuevo);
  document.getElementById("btn-guardar-mov").addEventListener("click", guardarMovimiento);
  document.getElementById("btn-add-prod").addEventListener("click", addProductLine);
  document.getElementById("prod-lines").addEventListener("click", e => {
    if (!e.target.classList.contains("btn-remove-prod")) return;
    if (document.querySelectorAll("#prod-lines .prod-line").length > 1) {
      e.target.closest(".prod-line").remove();
      refreshRemoveButtons();
    }
  });
});
