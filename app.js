/* =====================================================
   PROLAND ÓPTICA – app.js
   Lógica principal: datos, navegación, tabla, IA, storage
   ===================================================== */

// =====================================================
// 1. DATOS DEL DÍA 06/03/2026 (precargados)
// =====================================================

const CONSULTA_BASE = {
  id: "20260306_barrere",
  fecha: "06/03/2026",
  fechaISO: "2026-03-06",
  institucion: "Cooperativa La Barrereña",
  ciudad: "Eusebio Ayala",
  doctora: "Dra. Analía Gómez",
  // Operativo
  total_atendidos: 50,
  gotas_estudios: 5,
  recetas: 45,
  ventas: 30,
  avisaran: 8,
  no_volvieron: 3,
  solo_consulta: 2,
  no_quiere_usar: 1,
  ver_armazon: 1,
  socios: 34,
  particulares: 16,
  // Armazones
  arm_dra: 18,
  arm_proland: 3,
  arm_propio: 11,
  // Financiero
  total_ventas: 11780000,
  total_consultas: 2120000,
  senas_cobradas: 4240000,
  costo_dra: 2500000,
  costo_dif_dra: 380000,
  costo_arm_dra_unit: 45000,
  costo_arm_dra_qty: 18,
  costo_arm_dra: 810000,
  costo_peaje: 30000,
  costo_bolt: 330000,
  costo_eli: 150000,
  // Observaciones
  obs_consulta_diff: 40000,
  pago_transferencia: "Ignacia Ortíz de Galeano"
};

// Pacientes de las 4 planillas físicas
const PACIENTES_BASE = [
  // ─── Planilla 1 ───
  { n: 1, planilla: 1, nombre: "Fabio Martínez", tel: "91-379202", ci: "", consulta: 40000, venta: 650000, sena: 300000, saldo: 350000, cod_arm: "", tipo_grad: "AR", estado: "vendido" },
  { n: 2, planilla: 1, nombre: "Jan Castro", tel: "85-432901", ci: "61", consulta: 40000, venta: 620000, sena: 300000, saldo: 320000, cod_arm: "", tipo_grad: "AR VC", estado: "vendido" },
  { n: 3, planilla: 1, nombre: "Carolina Villasboa", tel: "84-256827", ci: "", consulta: 40000, venta: 800000, sena: 300000, saldo: 500000, cod_arm: "", tipo_grad: "AR VC", estado: "vendido" },
  { n: 4, planilla: 1, nombre: "Julio González", tel: "69-472809", ci: "", consulta: 40000, venta: 200000, sena: 0, saldo: 200000, cod_arm: "", tipo_grad: "", estado: "consulta" },
  { n: 5, planilla: 1, nombre: "Olga Szyrman", tel: "71-468622", ci: "", consulta: 40000, venta: 300000, sena: 110000, saldo: 190000, cod_arm: "", tipo_grad: "AR", estado: "vendido" },
  { n: 6, planilla: 1, nombre: "Mara López", tel: "85-084270", ci: "", consulta: 40000, venta: 300000, sena: 100000, saldo: 200000, cod_arm: "", tipo_grad: "AR", estado: "sena" },
  { n: 7, planilla: 1, nombre: "Fabrizia Santarrosa", tel: "35-488329", ci: "", consulta: 40000, venta: 300000, sena: 100000, saldo: 200000, cod_arm: "", tipo_grad: "AR", estado: "vendido" },
  { n: 8, planilla: 1, nombre: "Raquel Parada", tel: "22-811856", ci: "", consulta: 0, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "estudio", obs: "P/ Estudio de Retina" },
  { n: 9, planilla: 1, nombre: "Ramiro Lutz", tel: "22-234420", ci: "", consulta: 40000, venta: 350000, sena: 30000, saldo: 270000, cod_arm: "362655", tipo_grad: "AR", estado: "sena" },
  { n: 10, planilla: 1, nombre: "Jorja Parada", tel: "63-572901", ci: "", consulta: 40000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "pendiente", obs: "Va a esperar más" },
  { n: 11, planilla: 1, nombre: "Milpías Paredez", tel: "63-672901", ci: "", consulta: 40000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "pendiente", obs: "Va a esperar más" },
  { n: 12, planilla: 1, nombre: "Anastexia Vera", tel: "62-672901", ci: "", consulta: 40000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "consulta" },
  { n: 13, planilla: 1, nombre: "Lit Sevin", tel: "25-647953", ci: "", consulta: 40000, venta: 310000, sena: 180000, saldo: 130000, cod_arm: "S2161", tipo_grad: "NtoBco", estado: "vendido" },
  { n: 14, planilla: 1, nombre: "Mia Adriana", tel: "86-889815", ci: "", consulta: 40000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "consulta", obs: "Amigas p/cambiar sus cristales" },
  { n: 15, planilla: 1, nombre: "Pedro López", tel: "86-889815", ci: "", consulta: 40000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "consulta" },

  // ─── Planilla 2 ───
  { n: 16, planilla: 2, nombre: "Orinoco Franco", tel: "614-319702", ci: "", consulta: 50000, venta: 300000, sena: 100000, saldo: 760000, cod_arm: "AR", tipo_grad: "1386", estado: "sena" },
  { n: 17, planilla: 2, nombre: "Zaira Braga", tel: "71-213930", ci: "", consulta: 50000, venta: 500000, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "consulta", obs: "Solo consulta quiere" },
  { n: 18, planilla: 2, nombre: "Los Salvador", tel: "82-230540", ci: "", consulta: 40000, venta: 350000, sena: 150000, saldo: 200000, cod_arm: "Propio", tipo_grad: "NtoBco AR", estado: "vendido" },
  { n: 19, planilla: 2, nombre: "Julio Tómbez", tel: "91-546859", ci: "", consulta: 50000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "pendiente", obs: "No hay el modelo que quiere" },
  { n: 20, planilla: 2, nombre: "Oliva Menigo", tel: "83-367320", ci: "", consulta: 50000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "pendiente", obs: "Por ahora no" },
  { n: 21, planilla: 2, nombre: "Satimo Bazilli", tel: "71-253809", ci: "", consulta: 31000, venta: 50000, sena: 300000, saldo: 300000, cod_arm: "10807", tipo_grad: "AR", estado: "sena" },
  { n: 22, planilla: 2, nombre: "Katias Armond", tel: "85-439993", ci: "", consulta: 50000, venta: 350000, sena: 0, saldo: 300000, cod_arm: "", tipo_grad: "AR", estado: "sena" },
  { n: 23, planilla: 2, nombre: "Contanizotos", tel: "91-327614", ci: "", consulta: 40000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "pendiente", obs: "Se fue a hacer su moto" },
  { n: 24, planilla: 2, nombre: "Otalibio Garda", tel: "81-109842", ci: "", consulta: 50000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "pendiente", obs: "Se fue a hacer su moto" },
  { n: 25, planilla: 2, nombre: "Tomasio N.N", tel: "82-329211", ci: "", consulta: 50000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "estudio", obs: "Estudios" },
  { n: 26, planilla: 2, nombre: "Bilvi Lofa", tel: "86-250828", ci: "", consulta: 40000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "estudio", obs: "Estudios" },
  { n: 27, planilla: 2, nombre: "Nilgenia Armóbel", tel: "86-166363", ci: "", consulta: 40000, venta: 200000, sena: 100000, saldo: 100000, cod_arm: "Propio", tipo_grad: "Org Bco", estado: "vendido" },
  { n: 28, planilla: 2, nombre: "Barbenis Lorena", tel: "72-753879", ci: "", consulta: 50000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "estudio", obs: "Estudios" },
  { n: 29, planilla: 2, nombre: "Lhir32 Omo", tel: "81-376276", ci: "", consulta: 50000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "VC", estado: "consulta" },
  { n: 30, planilla: 2, nombre: "Ma. Idalia Baena", tel: "82-383820", ci: "40", consulta: 40000, venta: 200000, sena: 200000, saldo: 0, cod_arm: "", tipo_grad: "Org Bco VC", estado: "vendido" },

  // ─── Planilla 3 ───
  { n: 31, planilla: 3, nombre: "Sandra del Valle", tel: "9890", ci: "40", consulta: 40000, venta: 330000, sena: 50000, saldo: 300000, cod_arm: "", tipo_grad: "NteBco", estado: "sena" },
  { n: 32, planilla: 3, nombre: "Luz Domínguez", tel: "74-386683", ci: "", consulta: 50000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "consulta", obs: "50 tels" },
  { n: 33, planilla: 3, nombre: "Erma Fondo", tel: "32-176591", ci: "17638", consulta: 40000, venta: 350000, sena: 200000, saldo: 150000, cod_arm: "", tipo_grad: "1O Uit AR", estado: "vendido" },
  { n: 34, planilla: 3, nombre: "Graciela Jambrin", tel: "85-283848", ci: "1776", consulta: 40000, venta: 710000, sena: 200000, saldo: 350000, cod_arm: "", tipo_grad: "AR", estado: "vendido" },
  { n: 35, planilla: 3, nombre: "Interamanquera", tel: "86-553719", ci: "", consulta: 50000, venta: 330000, sena: 110000, saldo: 230000, cod_arm: "", tipo_grad: "AP", estado: "vendido" },
  { n: 36, planilla: 3, nombre: "Alekatzí Rojas", tel: "", ci: "", consulta: 50000, venta: 300000, sena: 200000, saldo: 0, cod_arm: "OGS", tipo_grad: "OrgTC", estado: "vendido" },
  { n: 37, planilla: 3, nombre: "Chombagede", tel: "83-445938", ci: "30", consulta: 0, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "pendiente", obs: "Se fue, no vino más" },
  { n: 38, planilla: 3, nombre: "Nhar Franco", tel: "82-943524", ci: "", consulta: 40000, venta: 350000, sena: 100000, saldo: 270000, cod_arm: "", tipo_grad: "KtoBco", estado: "sena" },
  { n: 39, planilla: 3, nombre: "Ma Dolores Brena", tel: "", ci: "", consulta: 40000, venta: 550000, sena: 300000, saldo: 250000, cod_arm: "", tipo_grad: "710 AR", estado: "vendido" },
  { n: 40, planilla: 3, nombre: "Carmen Cantero", tel: "", ci: "", consulta: 40000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "consulta", obs: "Amigas p/calibrar Son 2" },
  { n: 41, planilla: 3, nombre: "Gregoria Santa Cruz", tel: "", ci: "", consulta: 40000, venta: 0, sena: 0, saldo: 0, cod_arm: "", tipo_grad: "", estado: "consulta" },
  { n: 42, planilla: 3, nombre: "Ignacia Ortíz", tel: "", ci: "", consulta: 40000, venta: 300000, sena: 180000, saldo: 180000, cod_arm: "Propio", tipo_grad: "2 OrgBco", estado: "vendido", obs: "Transferencia" },
  { n: 43, planilla: 3, nombre: "Zoraida Alonzo", tel: "", ci: "", consulta: 40000, venta: 200000, sena: 100000, saldo: 100000, cod_arm: "", tipo_grad: "2 OrgBco", estado: "vendido" },
  { n: 44, planilla: 3, nombre: "Ma Sosa", tel: "82-688666", ci: "", consulta: 40000, venta: 500000, sena: 100000, saldo: 300000, cod_arm: "", tipo_grad: "2 OrgBco", estado: "sena" },
  { n: 45, planilla: 3, nombre: "Ma Aduya", tel: "85-499154", ci: "", consulta: 40000, venta: 420000, sena: 120000, saldo: 0, cod_arm: "", tipo_grad: "", estado: "pendiente" },

  // ─── Planilla 4 ───
  { n: 46, planilla: 4, nombre: "Aldo Cañete", tel: "81-774435", ci: "", consulta: 40000, venta: 360000, sena: 100000, saldo: 250000, cod_arm: "Atadar", tipo_grad: "KtoBco", estado: "vendido" },
  { n: 47, planilla: 4, nombre: "Marcela Delgadillo", tel: "23-397338", ci: "", consulta: 40000, venta: 320000, sena: 200000, saldo: 180000, cod_arm: "PS38012", tipo_grad: "KteBco", estado: "vendido" },
  { n: 48, planilla: 4, nombre: "Angelo Zarate", tel: "71-134516", ci: "", consulta: 40000, venta: 600000, sena: 0, saldo: 600000, cod_arm: "ISA170", tipo_grad: "710 AR", estado: "sena" },
];

// =====================================================
// 2. CÁLCULOS DINÁMICOS
// =====================================================
function calcularCierre(c) {
  const totalGenerado = c.total_ventas + c.total_consultas;
  const totalCobrado = c.total_consultas + c.senas_cobradas;
  const pendiente = c.total_ventas - c.senas_cobradas;
  const totalEgresos = c.costo_dra + c.costo_dif_dra + c.costo_arm_dra +
    c.costo_peaje + c.costo_bolt + c.costo_eli;
  return {
    totalGenerado,
    totalCobrado,
    pendiente,
    totalEgresos,
    utilDevengada: totalGenerado - totalEgresos,
    cajaNeta: totalCobrado - totalEgresos,
  };
}

// =====================================================
// 3. FORMATEO
// =====================================================
function fmt(n) {
  return "Gs. " + n.toLocaleString("es-PY");
}

// =====================================================
// 4. NAVEGACIÓN POR TABS
// =====================================================
function initTabs() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-section").forEach(s => s.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    });
  });
}

// =====================================================
// 5. RENDERIZAR DASHBOARD
// =====================================================
function renderDashboard() {
  const c = CONSULTA_BASE;
  const calc = calcularCierre(c);

  // Activos
  document.getElementById("a-ventas").textContent = fmt(c.total_ventas);
  document.getElementById("a-consultas").textContent = fmt(c.total_consultas);
  document.getElementById("a-total-gen").textContent = fmt(calc.totalGenerado);
  document.getElementById("a-cob-consultas").textContent = fmt(c.total_consultas);
  document.getElementById("a-cob-senas").textContent = fmt(c.senas_cobradas);
  document.getElementById("a-cob-total").textContent = fmt(calc.totalCobrado);
  document.getElementById("a-pendiente").textContent = fmt(calc.pendiente);

  // Pasivos
  document.getElementById("p-dra").textContent = fmt(c.costo_dra);
  document.getElementById("p-dif-dra").textContent = fmt(c.costo_dif_dra);
  document.getElementById("p-arm-dra").textContent = fmt(c.costo_arm_dra);
  document.getElementById("p-peaje").textContent = fmt(c.costo_peaje);
  document.getElementById("p-bolt").textContent = fmt(c.costo_bolt);
  document.getElementById("p-eli").textContent = fmt(c.costo_eli);
  document.getElementById("p-total").textContent = fmt(calc.totalEgresos);

  // Utilidad
  document.getElementById("u-devengada").textContent = fmt(calc.utilDevengada);
  document.getElementById("u-dev-formula").textContent =
    c.total_ventas.toLocaleString("es-PY") + " + " + c.total_consultas.toLocaleString("es-PY") + " − " + calc.totalEgresos.toLocaleString("es-PY");
  document.getElementById("u-caja").textContent = fmt(calc.cajaNeta);
  document.getElementById("u-caja-formula").textContent =
    calc.totalCobrado.toLocaleString("es-PY") + " − " + calc.totalEgresos.toLocaleString("es-PY");
  document.getElementById("u-pendiente").textContent = fmt(calc.pendiente);

  // Operativo
  document.getElementById("op-atendidos").textContent = c.total_atendidos;
  document.getElementById("op-recetas").textContent = c.recetas;
  document.getElementById("op-ventas").textContent = c.ventas;
  document.getElementById("op-avisaran").textContent = c.avisaran;
  document.getElementById("op-socios").textContent = c.socios;
  document.getElementById("op-part").textContent = c.particulares;
  document.getElementById("op-arm-dra").textContent = c.arm_dra;
  document.getElementById("op-arm-proland").textContent = c.arm_proland;
  document.getElementById("op-propios").textContent = c.arm_propio;

  // Indicadores
  const convAt = ((c.ventas / c.total_atendidos) * 100).toFixed(1);
  const convRec = ((c.ventas / c.recetas) * 100).toFixed(1);
  const ticket = Math.round(c.total_ventas / c.ventas);
  const senaProm = Math.round(c.senas_cobradas / c.ventas);
  const saldoProm = Math.round(calc.pendiente / c.ventas);
  const cobroPct = ((calc.totalCobrado / calc.totalGenerado) * 100).toFixed(1);

  document.getElementById("ind-conv-at").textContent = convAt + "%";
  document.getElementById("ind-conv-rec").textContent = convRec + "%";
  document.getElementById("ind-ticket").textContent = fmt(ticket);
  document.getElementById("ind-sena-prom").textContent = fmt(senaProm);
  document.getElementById("ind-saldo-prom").textContent = fmt(saldoProm);
  document.getElementById("ind-cobro-pct").textContent = cobroPct + "%";
}

// =====================================================
// 6. RENDERIZAR TABLA DE PACIENTES
// =====================================================
function renderTablaPacientes(filtro = "") {
  const tbody = document.getElementById("tbody-pacientes");
  const f = filtro.toLowerCase();
  const lista = PACIENTES_BASE.filter(p =>
    !filtro || p.nombre.toLowerCase().includes(f) || p.ci.toLowerCase().includes(f) || p.tel.includes(f)
  );
  tbody.innerHTML = lista.map(p => `
    <tr>
      <td>${p.n}</td>
      <td><strong>${p.nombre}</strong>${p.obs ? `<br><span style="font-size:11px;color:var(--text-muted)">${p.obs}</span>` : ""}</td>
      <td>${p.tel || "–"}</td>
      <td>${p.ci || "–"}</td>
      <td class="amount">${p.consulta ? fmt(p.consulta) : "–"}</td>
      <td class="amount positive">${p.venta ? fmt(p.venta) : "–"}</td>
      <td class="amount cash">${p.sena ? fmt(p.sena) : "–"}</td>
      <td class="amount pending">${p.saldo ? fmt(p.saldo) : "–"}</td>
      <td style="font-family:monospace;font-size:11px">${p.cod_arm || "–"}</td>
      <td>${p.tipo_grad || "–"}</td>
      <td><span class="badge-estado estado-${p.estado}">${estadoLabel(p.estado)}</span></td>
    </tr>
  `).join("");
}

function estadoLabel(e) {
  const m = { vendido: "Vendido", sena: "C/ Seña", consulta: "Solo consulta", pendiente: "Pendiente", estudio: "Estudio" };
  return m[e] || e;
}

// =====================================================
// 7. HISTORIAL
// =====================================================
function getHistorial() {
  const stored = localStorage.getItem("proland_historial");
  const hist = stored ? JSON.parse(stored) : [];
  // Asegurar que el día base siempre esté en el historial
  const ya = hist.find(h => h.id === CONSULTA_BASE.id);
  if (!ya) {
    hist.unshift({ ...CONSULTA_BASE });
    localStorage.setItem("proland_historial", JSON.stringify(hist));
  }
  return hist;
}

function renderHistorial() {
  const hist = getHistorial();
  const lista = document.getElementById("historial-list");
  if (!hist.length) {
    lista.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:40px">No hay consultas registradas aún.</p>`;
    return;
  }
  lista.innerHTML = hist.map(h => {
    const c = calcularCierre(h);
    return `
      <div class="hist-card ${h.id === CONSULTA_BASE.id ? 'active-day' : ''}">
        <div class="hist-info">
          <div class="hist-date">${h.fecha}</div>
          <div class="hist-loc">📍 ${h.institucion} · ${h.ciudad}</div>
        </div>
        <div class="hist-stats">
          <div class="hist-stat"><div class="hist-stat-val">${h.total_atendidos}</div><div class="hist-stat-label">Pacientes</div></div>
          <div class="hist-stat"><div class="hist-stat-val">${h.ventas}</div><div class="hist-stat-label">Ventas</div></div>
          <div class="hist-stat"><div class="hist-stat-val" style="font-size:14px">${fmt(c.utilDevengada)}</div><div class="hist-stat-label">Utilidad</div></div>
          <div class="hist-stat"><div class="hist-stat-val" style="font-size:14px">${fmt(c.cajaNeta)}</div><div class="hist-stat-label">Caja neta</div></div>
        </div>
      </div>`;
  }).join("");
}

// =====================================================
// 8. MÓDULO IA – TRANSCRIPCIÓN MÚLTIPLE DE PLANILLAS
// =====================================================

// Array global de archivos cargados: [{ name, base64, mimeType, status:'queued'|'ok'|'error' }]
let loadedFiles = [];

function getApiKey() {
  return localStorage.getItem("proland_gemini_key") || "";
}
function setApiKey(k) {
  localStorage.setItem("proland_gemini_key", k);
}

function initUpload() {
  const fileInput = document.getElementById("file-input");
  const dropzone = document.getElementById("upload-dropzone");
  const uploadArea = document.getElementById("upload-area");
  const previewArea = document.getElementById("preview-area");
  const iaResult = document.getElementById("ia-result");

  // Click en el dropzone o botón principal
  document.getElementById("btn-select-file").onclick = (e) => { e.stopPropagation(); fileInput.click(); };
  dropzone.onclick = (e) => { if (!e.target.closest("button")) fileInput.click(); };

  // Botón "Agregar más fotos" (cuando ya hay previews)
  document.getElementById("btn-add-more").onclick = () => fileInput.click();

  // Drag & drop
  dropzone.addEventListener("dragover", e => { e.preventDefault(); uploadArea.classList.add("drag-over"); });
  dropzone.addEventListener("dragleave", () => uploadArea.classList.remove("drag-over"));
  dropzone.addEventListener("drop", e => {
    e.preventDefault();
    uploadArea.classList.remove("drag-over");
    addFiles([...e.dataTransfer.files]);
  });

  // Input change — admite múltiples archivos
  fileInput.addEventListener("change", () => {
    addFiles([...fileInput.files]);
    fileInput.value = "";   // reset para permitir re-selección del mismo archivo
  });

  // Limpiar todo
  document.getElementById("btn-clear-preview").onclick = () => {
    loadedFiles = [];
    updatePreviewGrid();
    previewArea.classList.add("hidden");
    uploadArea.classList.remove("hidden");
    iaResult.classList.add("hidden");
  };

  // Analizar todas
  document.getElementById("btn-analyze").onclick = analyzeAllImages;

  // Toggle raw text
  document.getElementById("btn-toggle-raw").onclick = () => {
    const wrap = document.getElementById("ia-raw-wrap");
    wrap.classList.toggle("hidden");
    document.getElementById("btn-toggle-raw").textContent =
      wrap.classList.contains("hidden") ? "Ver texto crudo" : "Ocultar texto crudo";
  };

  // Aceptar resultados
  document.getElementById("btn-accept-result").onclick = () => {
    showToast("✅ Datos incorporados al historial");
  };
}

// Convertor File → base64
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const parts = e.target.result.split(",");
      resolve(parts[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Agregar nuevos archivos al array y actualizar la UI
async function addFiles(files) {
  const imageFiles = files.filter(f => f.type.startsWith("image/"));
  if (!imageFiles.length) { showToast("⚠️ Solo se aceptan imágenes"); return; }

  for (const f of imageFiles) {
    // Evitar duplicados por nombre+tamaño
    const dup = loadedFiles.find(x => x.name === f.name && x.size === f.size);
    if (dup) continue;
    const b64 = await fileToBase64(f);
    loadedFiles.push({ name: f.name, size: f.size, base64: b64, mimeType: f.type || "image/jpeg", status: "queued", dataUrl: "data:" + (f.type || "image/jpeg") + ";base64," + b64 });
  }

  updatePreviewGrid();

  const previewArea = document.getElementById("preview-area");
  const uploadArea = document.getElementById("upload-area");
  previewArea.classList.remove("hidden");
  uploadArea.classList.add("hidden");
}

// Renderizar la grilla de thumbnails
function updatePreviewGrid() {
  const grid = document.getElementById("multi-preview-grid");
  const count = document.getElementById("preview-count");
  count.textContent = loadedFiles.length + (loadedFiles.length === 1 ? " página" : " páginas");

  grid.innerHTML = loadedFiles.map((f, i) => {
    const statusIcon = f.status === "ok" ? "✅"
      : f.status === "error" ? "❌"
        : "⏳";
    return `
      <div class="thumb-card" id="thumb-${i}">
        <img src="${f.dataUrl}" alt="${f.name}" />
        <div class="thumb-label">Pág. ${i + 1} – ${f.name}</div>
        <span class="thumb-status">${statusIcon}</span>
        <button class="thumb-remove" data-idx="${i}" title="Quitar esta imagen">✕</button>
      </div>`;
  }).join("");

  // Handlers para quitar imágenes individuales
  grid.querySelectorAll(".thumb-remove").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.idx);
      loadedFiles.splice(idx, 1);
      updatePreviewGrid();
      if (!loadedFiles.length) {
        document.getElementById("preview-area").classList.add("hidden");
        document.getElementById("upload-area").classList.remove("hidden");
        document.getElementById("ia-result").classList.add("hidden");
      }
    });
  });
}

// Analizar TODAS las imágenes en secuencia
async function analyzeAllImages() {
  const apiKey = getApiKey();
  if (!apiKey) { showModal("modal-api"); return; }
  if (!loadedFiles.length) { showToast("⚠️ Primero seleccioná al menos una imagen"); return; }

  const btn = document.getElementById("btn-analyze");
  const icon = document.getElementById("analyze-icon");
  const txt = document.getElementById("analyze-text");
  const progWrap = document.getElementById("progress-wrap");
  const progBar = document.getElementById("progress-bar");
  const progLbl = document.getElementById("progress-label");

  btn.disabled = true;
  icon.innerHTML = `<span class="spinner"></span>`;
  progWrap.classList.remove("hidden");

  const allPacientes = [];
  const allRaw = [];

  for (let i = 0; i < loadedFiles.length; i++) {
    const f = loadedFiles[i];
    const pct = Math.round(((i) / loadedFiles.length) * 100);
    progBar.style.width = pct + "%";
    txt.textContent = `Página ${i + 1} de ${loadedFiles.length}…`;
    progLbl.textContent = `Analizando página ${i + 1} de ${loadedFiles.length}…`;
    // Marcar como en proceso
    loadedFiles[i].status = "queued";
    updatePreviewGrid();

    try {
      const { pacientes, raw } = await analyzeOnePage(f.base64, f.mimeType, apiKey);
      allPacientes.push(...pacientes.map((p, j) => ({ ...p, _pagina: i + 1 })));
      allRaw.push(`\n\n=== Página ${i + 1} (${f.name}) ===\n${raw}`);
      loadedFiles[i].status = "ok";
    } catch (e) {
      allRaw.push(`\n\n=== Página ${i + 1} ERROR ===\n${e.message}`);
      loadedFiles[i].status = "error";
    }
    updatePreviewGrid();
  }

  progBar.style.width = "100%";
  txt.textContent = `Analizar todas con IA`;
  progLbl.textContent = `✅ ${loadedFiles.length} página(s) procesada(s)`;
  btn.disabled = false;
  icon.textContent = "🤖";

  // Mostrar resultado combinado
  document.getElementById("ia-raw-text").textContent = allRaw.join("");
  renderIAResult({ pacientes: allPacientes }, allRaw.join(""));
}

// Analizar una sola página y devolver { pacientes, raw }
async function analyzeOnePage(base64, mimeType, apiKey) {
  const prompt = `Eres un asistente de análisis de planillas oftalmológicas.
Analizá esta foto de una planilla de atención y devolveme un JSON válido con un array llamado "pacientes".
Cada paciente debe tener estos campos (si no los encontrás dejá el campo como string vacío ""):
- n: número de fila (número)
- nombre: nombre y apellido del paciente
- telefono: número de teléfono
- ci: número de cédula
- pago_consulta: monto numérico del pago de consulta (solo número, sin Gs. ni puntos)
- venta: monto total de venta (número)
- sena: monto de la seña (número)
- saldo: monto del saldo pendiente (número)
- cod_armazon: código o nombre del armazón
- tipo_graduacion: tipo de graduación (AR, VC, NtoBco, etc.)
- observacion: cualquier nota o detalle adicional visible
- estado: "vendido", "sena", "consulta", "pendiente" o "estudio" según lo que se vea

Respondé SOLO con el JSON, sin explicaciones, sin markdown, sin backticks.`;

  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            { inline_data: { mime_type: mimeType, data: base64 } }
          ]
        }]
      })
    }
  );

  if (!resp.ok) {
    const err = await resp.json();
    throw new Error(err.error?.message || "Error de la API (" + resp.status + ")");
  }

  const data = await resp.json();
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

  let pacientes = [];
  try {
    const clean = rawText.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    pacientes = parsed.pacientes || [];
  } catch (_) {
    const match = rawText.match(/\{[\s\S]*\}/);
    if (match) {
      const parsed = JSON.parse(match[0]);
      pacientes = parsed.pacientes || [];
    }
  }

  return { pacientes, raw: rawText };
}


function renderIAResult(parsed, rawText) {
  const resultBody = document.getElementById("ia-result-body");
  document.getElementById("ia-result").classList.remove("hidden");

  if (!parsed || !parsed.pacientes) {
    resultBody.innerHTML = `<p style="color:var(--yellow)">⚠️ La IA respondió pero no pudo extraer datos estructurados. Revisá el texto crudo.</p>`;
    document.getElementById("ia-raw-wrap").classList.remove("hidden");
    return;
  }

  const rows = parsed.pacientes.map(p => `
    <tr>
      <td style="color:var(--accent);font-weight:600">${p._pagina ? 'P' + p._pagina : '–'}</td>
      <td>${p.n || '–'}</td>
      <td><strong>${p.nombre || '–'}</strong>${p.observacion ? `<br><small style="color:var(--text-muted)">${p.observacion}</small>` : ''}</td>
      <td>${p.telefono || '–'}</td>
      <td>${p.ci || '–'}</td>
      <td>${p.pago_consulta ? fmt(+p.pago_consulta) : '–'}</td>
      <td class="amount positive">${p.venta ? fmt(+p.venta) : '–'}</td>
      <td class="amount cash">${p.sena ? fmt(+p.sena) : '–'}</td>
      <td class="amount pending">${p.saldo ? fmt(+p.saldo) : '–'}</td>
      <td style="font-size:11px">${p.cod_armazon || '–'}</td>
      <td>${p.tipo_graduacion || '–'}</td>
      <td><span class="badge-estado estado-${p.estado || 'consulta'}">${estadoLabel(p.estado || 'consulta')}</span></td>
    </tr>
  `).join('');

  const totalPages = [...new Set(parsed.pacientes.map(p => p._pagina).filter(Boolean))].length;

  resultBody.innerHTML = `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Pág.</th><th>N°</th><th>Paciente</th><th>Tel.</th><th>CI</th>
            <th>Consulta</th><th>Venta</th><th>Seña</th><th>Saldo</th>
            <th>Armazón</th><th>Grad.</th><th>Estado</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p style="margin-top:12px;font-size:12px;color:var(--text-muted)">
      ✅ Se encontraron <strong style="color:var(--green)">${parsed.pacientes.length} pacientes</strong>
      en <strong style="color:var(--accent)">${totalPages || loadedFiles.length} página(s)</strong> de planilla.
    </p>
  `;
}

// =====================================================
// 9. MODAL API KEY
// =====================================================
function initModals() {
  // API Modal
  document.getElementById("btn-api").onclick = () => showModal("modal-api");
  document.getElementById("btn-cancel-api").onclick = () => hideModal("modal-api");
  document.getElementById("btn-save-api").onclick = () => {
    const v = document.getElementById("api-key-input").value.trim();
    if (!v) { showToast("Ingresá una API Key válida"); return; }
    setApiKey(v);
    hideModal("modal-api");
    showToast("✅ API Key guardada");
  };

  // Nueva Consulta
  document.getElementById("btn-nueva-consulta").onclick = () => showModal("modal-nueva");
  document.getElementById("btn-cancel-nueva").onclick = () => hideModal("modal-nueva");
  document.getElementById("btn-save-nueva").onclick = () => {
    const fecha = document.getElementById("nueva-fecha").value;
    const inst = document.getElementById("nueva-inst").value.trim();
    const ciudad = document.getElementById("nueva-ciudad").value.trim();
    if (!fecha || !inst) { showToast("Completá la fecha y la institución"); return; }
    const [y, m, d] = fecha.split("-");
    const nuevaConsulta = {
      ...CONSULTA_BASE,
      id: "consulta_" + fecha.replace(/-/g, ""),
      fecha: `${d}/${m}/${y}`,
      fechaISO: fecha,
      institucion: inst,
      ciudad,
      total_atendidos: 0, gotas_estudios: 0, recetas: 0, ventas: 0,
      avisaran: 0, no_volvieron: 0, solo_consulta: 0, no_quiere_usar: 0, ver_armazon: 0,
      socios: 0, particulares: 0, arm_dra: 0, arm_proland: 0, arm_propio: 0,
      total_ventas: 0, total_consultas: 0, senas_cobradas: 0,
    };
    const hist = getHistorial();
    hist.unshift(nuevaConsulta);
    localStorage.setItem("proland_historial", JSON.stringify(hist));
    hideModal("modal-nueva");
    renderHistorial();
    showToast("✅ Consulta creada: " + nuevaConsulta.fecha);
  };

  // Si no hay API key guardada y la pestaña activa es "Cargar", sugerir configurarla
  if (!getApiKey()) {
    setTimeout(() => {
      const tabCargar = document.getElementById("nav-cargar");
      tabCargar.addEventListener("click", () => {
        if (!getApiKey()) showModal("modal-api");
      }, { once: true });
    }, 500);
  }
}

function showModal(id) {
  document.getElementById(id).classList.remove("hidden");
}
function hideModal(id) {
  document.getElementById(id).classList.add("hidden");
}

// =====================================================
// 10. TOAST
// =====================================================
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.classList.remove("hidden");
  document.getElementById("toast-msg").textContent = msg;
  requestAnimationFrame(() => toast.classList.add("show"));
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.classList.add("hidden"), 350);
  }, 3000);
}

// =====================================================
// 11. BÚSQUEDA DE PACIENTES
// =====================================================
function initSearch() {
  document.getElementById("search-pacientes").addEventListener("input", e => {
    renderTablaPacientes(e.target.value);
  });
}

// =====================================================
// 12. COSTOS DE LABORATORIO (dinámicos)
// =====================================================
const LAB_ITEMS = [
  { id: "cristal", label: "Cristal + Armazón" },
  { id: "estuche", label: "Estuche" },
  { id: "pano", label: "Paño" },
  { id: "bolsa", label: "Bolsa Proland" },
];

function calcLabCosts() {
  let subtotal = 0;
  LAB_ITEMS.forEach(item => {
    const unit = parseInt(document.getElementById("lab-" + item.id + "-unit")?.value) || 0;
    const qty = parseInt(document.getElementById("lab-" + item.id + "-qty")?.value) || 0;
    const tot = unit * qty;
    subtotal += tot;
    const el = document.getElementById("lab-" + item.id + "-total");
    if (el) el.textContent = fmt(tot);
  });
  const subEl = document.getElementById("p-lab-subtotal");
  if (subEl) subEl.textContent = fmt(subtotal);
  return subtotal;
}

function recalcTotales() {
  const c = CONSULTA_BASE;
  const lab = calcLabCosts();

  const totalEgresos = c.costo_dra + c.costo_dif_dra + c.costo_arm_dra +
    c.costo_peaje + c.costo_bolt + c.costo_eli + lab;
  const totalGenerado = c.total_ventas + c.total_consultas;
  const totalCobrado = c.total_consultas + c.senas_cobradas;

  document.getElementById("p-total").textContent = fmt(totalEgresos);
  document.getElementById("u-devengada").textContent = fmt(totalGenerado - totalEgresos);
  document.getElementById("u-dev-formula").textContent =
    totalGenerado.toLocaleString("es-PY") + " − " + totalEgresos.toLocaleString("es-PY");
  document.getElementById("u-caja").textContent = fmt(totalCobrado - totalEgresos);
  document.getElementById("u-caja-formula").textContent =
    totalCobrado.toLocaleString("es-PY") + " − " + totalEgresos.toLocaleString("es-PY");
}

function initLabCosts() {
  // Inicializar totales en 0
  calcLabCosts();
  // Escuchar cambios en cualquier input del laboratorio
  LAB_ITEMS.forEach(item => {
    ["unit", "qty"].forEach(type => {
      const el = document.getElementById("lab-" + item.id + "-" + type);
      if (el) el.addEventListener("input", recalcTotales);
    });
  });
}

// =====================================================
// 13. INIT
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  renderDashboard();
  renderTablaPacientes();
  renderHistorial();
  initUpload();
  initModals();
  initSearch();
  initLabCosts();

  // Si no hay API key, pre-cargar en el input si existe
  const saved = getApiKey();
  if (saved) document.getElementById("api-key-input").value = saved;
});

