// ===== Toast helper (Toastify)
function showToast(text, type = "info") {
  const styles = {
    success: {
      background: "linear-gradient(to right, #00b09b, #96c93d)",
    },
    info: {
      background: "linear-gradient(to right, #7b4397, #dc2430)",
    },
    error: {
      background: "linear-gradient(to right, #ff416c, #ff4b2b)",
    },
  };

  Toastify({
    text: text,
    duration: 5000,
    gravity: "top",
    position: "right",
    close: true,
    style: styles[type] || styles.info,
  }).showToast();
}

/* ---- DATA ---- */
/* PERFUMERÍA (con subcarpetas) */

// ---- FRESCOR ----
const productosFrescor = [
  { id:'pf1',  name:'Pitangá Frescor',   price:13999, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-1.jpg',  category:'perfumeria', subcat:'Frescor', aromas:['Cítrico','Verde','Fresco'] },
  { id:'pf21', name:'Frescor Ishpink',   price:23000,     img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-21.jpg', category:'perfumeria', subcat:'Frescor', aromas:['Floral','Especiado suave','Herbal'] },
  { id:'pf22', name:'Frescor Açaí',      price:23000,     img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-22.jpg', category:'perfumeria', subcat:'Frescor', aromas:['Frutal','Dulce','Exótico'] },
  { id:'pf23', name:'Frescor Castaña',   price:23000,     img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-23.jpg', category:'perfumeria', subcat:'Frescor', aromas:['Dulce','Cremoso','Avainillado','Frutal seco'] },
  { id:'pf24', name:'Frescor Cacau',     price:23000,     img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-24.jpg', category:'perfumeria', subcat:'Frescor', aromas:['Cacao','Dulce','Gourmand','Amaderado suave'] },
  { id:'pf25', name:'Frescor Maracuyá',  price:23000,     img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-25.jpg', category:'perfumeria', subcat:'Frescor', aromas:['Frutal','Cítrico','Tropical'] },
  { id:'pf26', name:'Frescor Estoraque', price:23000,     img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-26.jpg', category:'perfumeria', subcat:'Frescor', aromas:['Ambarado','Especiado','Resinoso','Balsámico'] },
];

// ---- KRISKA ----
const productosKriska = [
  { id:'pf4', name:'Kriska Shock',    price:12999, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-4.jpg',  category:'perfumeria', subcat:'Kriska', aromas:['Frutal'] },
  { id:'kr1', name:'Kriska Drama',    price:11999, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-12.jpg', category:'perfumeria', subcat:'Kriska', aromas:['Frutal','Intenso'] },
  { id:'kr2', name:'Kriska Clásico',  price:11499, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-13.jpg', category:'perfumeria', subcat:'Kriska', aromas:['Floral'] },
  { id:'kr3', name:'Kriska Jeans',    price:10999, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-14.jpg', category:'perfumeria', subcat:'Kriska', aromas:['Cítrico','Casual'] },
];

// ---- HUMOR ----
const productosHumorFem = [
  { id:'pf5', name:'Humor Própria',      price:11999, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-5.jpg',  category:'perfumeria', subcat:'Humor', aromas:['Frutal'] },
  { id:'hu1', name:'Humor Beijo',        price:11999, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-9.jpg',  category:'perfumeria', subcat:'Humor', aromas:['Frutal','Dulce'] },
  { id:'hu2', name:'Humor Transforma',   price:12499, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-10.jpg', category:'perfumeria', subcat:'Humor', aromas:['Floral','Amaderado'] },
  { id:'hu3', name:'Humor Meu Primero',  price:12999, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-11.jpg', category:'perfumeria', subcat:'Humor', aromas:['Oriental'] },
];

// ---- LUNA ----
const productosLuna = [
  { id:'pf8',  name:'Luna Rubí',      price:14499, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-8.jpg',  category:'perfumeria', subcat:'Luna', aromas:['Chipre','Especiado','Amaderado','Floral'] },
  { id:'lu1',  name:'Luna Radiante',  price:13999, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-15.jpg', category:'perfumeria', subcat:'Luna', aromas:['Floral','Frutal'] },
  { id:'lu2',  name:'Luna Actitud',   price:14499, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-16.jpg', category:'perfumeria', subcat:'Luna', aromas:['Amaderado','Floral'] },
  { id:'lu3',  name:'Luna Intenso',   price:14999, img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-17.jpg', category:'perfumeria', subcat:'Luna', aromas:['Oriental','Intenso'] },
  { id:'pf18', name:'Luna Ilumina',   price:45000,     img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-18.jpg', category:'perfumeria', subcat:'Luna', aromas:['Chipre','Floral','Frutal','Especiado suave','Almizclado'] },
  { id:'pf19', name:'Luna Coragem',   price:50000,     img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-19.jpg', category:'perfumeria', subcat:'Luna', aromas:['Chipre','Floral','Especiado','Amaderado','Ámbar'] },
  { id:'pf20', name:'Luna Absoluta',  price:47000,     img:'assets/img/productos/perfumeria/femenina/perfumeria-femenina-20.jpg', category:'perfumeria', subcat:'Luna', aromas:['Chipre Floral','Frutal rojo','Floral','Amaderado','Almizclado','Dulce'] },
];

/* ---- MASCULINO ---- */

// ---- KAIAK ----
const productosKaiak = [
  { id:'pm6',  name:'Kaiak Urbe',     price:15999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-6.jpg',  category:'perfumeria', subcat:'Kaiak', aromas:['Aromático','Amaderado'] },
  { id:'pm7',  name:'Kaiak Aventura', price:15999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-7.jpg',  category:'perfumeria', subcat:'Kaiak', aromas:['Aromático','Fresco'] },
  { id:'pm8',  name:'Kaiak Oceano',   price:16999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-8.jpg',  category:'perfumeria', subcat:'Kaiak', aromas:['Acuático','Aromático'] },
  { id:'pm13', name:'Kaiak Noite',    price:50000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-13.jpg', category:'perfumeria', subcat:'Kaiak', aromas:['Aromático','Especiado','Amaderado'] },
  { id:'pm14', name:'Kaiak Pulso',    price:34000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-14.jpg', category:'perfumeria', subcat:'Kaiak', aromas:['Cítrico','Aromático','Amaderado'] },
  { id:'pm15', name:'Kaiak Sonar',    price:36000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-15.jpg', category:'perfumeria', subcat:'Kaiak', aromas:['Acuático','Aromático','Amaderado'] },
  { id:'pm16', name:'Kaiak Clásico',  price:27000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-16.jpg', category:'perfumeria', subcat:'Kaiak', aromas:['Aromático','Acuático','Fougère'] },
];

// ---- ESSENCIAL ----
const productosEssencial = [
  { id:'pm2',  name:'Essencial Oud',                price:21999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-2.jpg',  category:'perfumeria', subcat:'Essencial', aromas:['Amaderado','Especiado','Oud'] }, 
  { id:'pe2',  name:'Essencial Supreme Masculino',  price:23999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-9.jpg',  category:'perfumeria', subcat:'Essencial', aromas:['Amaderado','Ámbar','Especiado'] }, 
  { id:'pe4',  name:'Essencial Oud Masculino',      price:24999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-10.jpg', category:'perfumeria', subcat:'Essencial', aromas:['Amaderado','Especiado','Oud'] }, 
  { id:'pe5',  name:'Essencial Exclusivo Masculino',price:22999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-11.jpg', category:'perfumeria', subcat:'Essencial', aromas:['Cítrico','Amaderado'] },
  { id:'pe17', name:'Essencial Único',              price:54000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-17.jpg', category:'perfumeria', subcat:'Essencial', aromas:['Amaderado','Especiado','Ámbar'] }, 
  { id:'pe18', name:'Essencial Oud Pimienta',       price:52000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-18.jpg', category:'perfumeria', subcat:'Essencial', aromas:['Amaderado','Especiado','Oud','Frutal'] }, 
  { id:'pe19', name:'Essencial Elixir',             price:50000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-19.jpg', category:'perfumeria', subcat:'Essencial', aromas:['Amaderado','Cuero','Vainilla','Ámbar'] }, 
];

// ---- HOMEM ----
const productosHomem = [
  { id:'pm3',  name:'Homem Potence',  price:18999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-3.jpg',  category:'perfumeria', subcat:'Homem', aromas:['Amaderado','Especiado'] },
  { id:'hm1',  name:'Homem Neo',      price:25999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-12.jpg', category:'perfumeria', subcat:'Homem', aromas:['Oriental','Amaderado'] },
  { id:'hm2',  name:'Homem Coragio',  price:23999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-4.jpg',  category:'perfumeria', subcat:'Homem', aromas:['Cítrico','Amaderado'] },
  { id:'hm3',  name:'Homem Essence',  price:24999, img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-5.jpg',  category:'perfumeria', subcat:'Homem', aromas:['Ámbar','Especiado'] },
  { id:'hm20', name:'Homem Elo',      price:47000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-20.jpg', category:'perfumeria', subcat:'Homem', aromas:['Amaderado','Aromático','Especiado'] }, 
  { id:'hm21', name:'Homem Tato',     price:45000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-21.jpg', category:'perfumeria', subcat:'Homem', aromas:['Amaderado','Especiado','Cuero','Ámbar'] }, 
  { id:'hm22', name:'Homem Clásico',  price:40000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-22.jpg', category:'perfumeria', subcat:'Homem', aromas:['Aromático','Fougère','Amaderado'] }, 
  { id:'hm23', name:'Homem Nos',      price:39000,     img:'assets/img/productos/perfumeria/masculina/perfumeria-masculina-23.jpg', category:'perfumeria', subcat:'Homem', aromas:['Amaderado','Ámbar','Especiado'] }, 
];

// ---- UNIÓN MASCULINA (Kaiak + Essencial + Homem) ----
const productosMasculina = [
  ...productosKaiak,
  ...productosEssencial,
  ...productosHomem,
];

// ---- UNIÓN PERFUMERÍA (femenina + masculina) ----
let products = [
  ...productosFrescor,
  ...productosKriska,
  ...productosHumorFem,
  ...productosLuna,
  ...productosMasculina,
];

// ===============================
// Carga asincrónica de productos (JSON) - Proyecto Final
// ===============================
async function loadProductsFromJSON(){
  try {
    const res = await fetch("assets/data/products.json", { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (Array.isArray(data) && data.length) {
      products = data;
      // Re-render sin romper nada
      if (typeof renderPerfumeria === "function") {
        try { renderPerfumeria(); } catch {}
      }
    }
  } catch {
    // fallback: se mantiene el array original (por si abren con file://)
  }
}

document.addEventListener("DOMContentLoaded", () => { loadProductsFromJSON(); });


const SUBCAT_ORDER = ['Kaiak','Essencial','Kriska','Luna','Humor','Homem','Frescor'];
const currentFilters = { subcat:'*', aroma:'*' };

/* CUIDADOS */
const productosCuidados = [
  { id:'cd1', name:'Tododia Cereza Negra – Crema 400 ml',     price:8999,  img:'assets/img/productos/cuidados/cuidados-1.jpg', subcat:'Tododia' },
  { id:'cd2', name:'Tododia Body Splash Cereza Negra 200 ml', price:7999,  img:'assets/img/productos/cuidados/cuidados-2.jpg', subcat:'Tododia' },
  { id:'cd3', name:'Jabón en barra Tododia (x5)',             price:6499,  img:'assets/img/productos/cuidados/cuidados-3.jpg', subcat:'Tododia' },
  { id:'cd4', name:'Ekos Mini Jabones Surtidos',              price:6999,  img:'assets/img/productos/cuidados/cuidados-4.jpg', subcat:'Ekos' },
  { id:'cd5', name:'Ekos Castanha Pulpa corporal 400 ml',     price:9999,  img:'assets/img/productos/cuidados/cuidados-5.jpg', subcat:'Ekos' },
  { id:'cd6', name:'Tododia Refil 400 ml',                    price:5999,  img:'assets/img/productos/cuidados/cuidados-6.jpg', subcat:'Tododia' },
];

/* MAQUILLAJE */
const productosMaquillaje = [
  { id:'mq1', name:'UNA Cushion Base',      price:10999, img:'assets/img/productos/maquillaje/maquillaje-1.jpg', subcat:'UNA' },
  { id:'mq2', name:'UNA Gloss FPS15',       price:6999,  img:'assets/img/productos/maquillaje/maquillaje-2.jpg', subcat:'UNA' },
  { id:'mq3', name:'FACES Máscara Negra',   price:5499,  img:'assets/img/productos/maquillaje/maquillaje-3.jpg', subcat:'FACES' },
  { id:'mq4', name:'UNA Máscara Magnífico', price:8499,  img:'assets/img/productos/maquillaje/maquillaje-4.jpg', subcat:'UNA' },
  { id:'mq5', name:'FACES Labial',          price:5999,  img:'assets/img/productos/maquillaje/maquillaje-5.jpg', subcat:'FACES' },
  { id:'mq6', name:'UNA Primer Blur',       price:7999,  img:'assets/img/productos/maquillaje/maquillaje-6.jpg', subcat:'UNA' },
  { id:'mq7', name:'UNA Serum Pestañas',    price:9999,  img:'assets/img/productos/maquillaje/maquillaje-7.jpg', subcat:'UNA' },
  { id:'mq8', name:'UNA Delineador',        price:6499,  img:'assets/img/productos/maquillaje/maquillaje-8.jpg', subcat:'UNA' },
];

/* REGALOS */
const productosRegalos = [
  { id:'rg1', name:'Set Tododia jabones (edición)', price:7999,  img:'assets/img/productos/regalos/regalos-1.jpg', subcat:'Sets' },
  { id:'rg2', name:'Kaiak Vital Dúo',               price:21999, img:'assets/img/productos/regalos/regalos-2.jpg', subcat:'Perfumería' },
  { id:'rg3', name:'Kit UNA Mirada',                price:16999, img:'assets/img/productos/regalos/regalos-3.jpg', subcat:'Maquillaje' },
  { id:'rg4', name:'Spray de ambientes Todanoite',  price:10999, img:'assets/img/productos/regalos/regalos-4.jpg', subcat:'Hogar' },
  { id:'rg5', name:'Bolsa de regalo Natura',        price:1999,  img:'assets/img/productos/regalos/regalos-5.jpg', subcat:'Accesorios' },
  { id:'rg6', name:'Set regalo mini',               price:9999,  img:'assets/img/productos/regalos/regalos-6.jpg', subcat:'Sets' },
];

/* ---- Utilidades ----*/
const slug = s => (s || 'otros').toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9\-]/g,'');

function applyTitleAnimations(){
  const SELECTORS = ['.section-title','h1','h2','h3','h4'];
  document.querySelectorAll(SELECTORS.join(',')).forEach(el=>{
    if (el.classList.contains('no-anim')) return;
    el.classList.remove('animate__animated','animated');
    el.classList.add('wow','animate__fadeInUp');
    if (!el.hasAttribute('data-wow-duration')) el.setAttribute('data-wow-duration','0.8s');
    if (!el.hasAttribute('data-wow-offset'))   el.setAttribute('data-wow-offset','10');
  });

  if (typeof WOW !== 'undefined'){
    if (!window.__wowInstance){
      window.__wowInstance = new WOW({
        boxClass: 'wow',
        animateClass: 'animate__animated',
        offset: 10,
        mobile: true,
        live: false
      });
      window.__wowInstance.init();
    } else {
      window.__wowInstance.sync && window.__wowInstance.sync();
    }
/* ---- UI: mensajes en DOM ---- */
function showToastMessage(text, delay = 3000) {
  const toastEl = document.getElementById("welcomeToast");
  const msgEl = document.getElementById("welcomeToastMsg");
  if (!toastEl || !msgEl || typeof bootstrap === "undefined") return;

  msgEl.textContent = text;
  const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay });
  toast.show();
}

/* ---- DEBUG (para no usar consola en la entrega) ---- */
const DEBUG = false;
const debugLog = (...args) => { if (DEBUG) console.log(...args); };


    // Forzar animación para elementos ya en viewport 
    requestAnimationFrame(()=>{
      document.querySelectorAll('.wow').forEach(el=>{
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight - 10){
          el.classList.add('animate__animated'); 
        }
      });
    });
  }
}
/* ---- Swiper: inicializador por fila (sin huecos) ---- */
function initSwiperForRow(rowId, { loop = false } = {}) {
  const container = document.getElementById(rowId);
  if (!container) return null;

  // flechas hermanas dentro de .carousel-row
  const parent = container.closest('.carousel-row');
  const nextEl = parent?.querySelector(`.carousel-btn.next[data-target="${rowId}"]`);
  const prevEl = parent?.querySelector(`.carousel-btn.prev[data-target="${rowId}"]`);
  const paginationEl = container.querySelector('.swiper-pagination');

  return new Swiper(`#${rowId}`, {
    slidesPerView: 'auto',
    spaceBetween: 16,
    loop,

    // <<< CLAVES para que no quede espacio en productos
    autoHeight: false,
    slidesOffsetBefore: 0,
    slidesOffsetAfter: 0,
    roundLengths: true,
    // >>>

    watchOverflow: true,

    observer: true,
    observeParents: true,
    resizeObserver: true,

    centeredSlides: false,
    slidesPerGroup: 1,
    keyboard: { enabled: true },
    a11y: { enabled: true },

    navigation: (nextEl && prevEl) ? { nextEl, prevEl } : undefined,
    pagination: paginationEl ? { el: paginationEl, clickable: true } : undefined
  });
}

/* ---- Render Perfumería (con Swiper) ---- */
function renderPerfumeria({ subcat='*', aroma='*' } = {}){
  const container = document.getElementById('perfumeria-groups');
  if (!container) return;

  if (!Array.isArray(products)) {
    console.error('products no está definido o no es un array', products);
    container.innerHTML = '<p class="text-danger">No se pudo cargar perfumería.</p>';
    
  showToast("🚨 Ocurrió un error. Intentá nuevamente", "error");
return;
  }

  let list = products.filter(p => p.category === 'perfumeria');
  if (subcat !== '*') list = list.filter(p => p.subcat === subcat);
  if (aroma !== '*')  list = list.filter(p => (p.aromas || []).indexOf(aroma) !== -1);

  // agrupar por subcat
  const groups = {};
  for (const p of list) {
    const key = p.subcat || 'Otros';
    if (!groups[key]) groups[key] = [];
    groups[key].push(p);
  }

  // orden definido
  const ordered = (subcat === '*'
    ? SUBCAT_ORDER.filter(k => (groups[k] || []).length > 0)
    : [subcat]).filter(Boolean);

  container.innerHTML = ordered.map(key => {
    const items = (groups[key] || []).sort((a,b)=> a.name.localeCompare(b.name));
    const rowId = `row-${slug(key)}`;
    return `
      <h3 class="subcat-heading mb-3 animate-fadeUp">${key}</h3>
      <div class="carousel-row mb-4">
        <button class="carousel-btn prev" aria-label="Anterior ${key}" data-target="${rowId}" aria-controls="${rowId}">
          <i class="bi bi-chevron-left" aria-hidden="true"></i>
        </button>

        <div class="products-row swiper" id="${rowId}"
             role="region" aria-roledescription="carousel" aria-label="Carrusel de ${key}">
          <div class="swiper-wrapper">
            ${items.map((p,i) => `
              <div class="swiper-slide">
                ${cardProductHTML(p,i)}
              </div>
            `).join('')}
          </div>
          <div class="swiper-pagination" aria-hidden="true"></div>
        </div>

        <button class="carousel-btn next" aria-label="Siguiente ${key}" data-target="${rowId}" aria-controls="${rowId}">
          <i class="bi bi-chevron-right" aria-hidden="true"></i>
        </button>
      </div>
    `;
  }).join('') || '<p class="text-muted">No hay productos para el filtro seleccionado.</p>';

  if (container && container.innerHTML && container.innerHTML.includes("No hay productos para el filtro seleccionado")) {
    showToast("🔍 No se encontraron productos", "info");
  }


  // Inicializar cada fila Swiper
  ordered.forEach(key => initSwiperForRow(`row-${slug(key)}`, { loop:false }));
  watchReveals(container);
}

/* ---- Card producto (performance + a11y) ----- */
function cardProductHTML(p, i = 0) {
  const aromaBadges = (p.aromas || [])
    .map(a => `<span class="badge badge-aroma me-1 mb-1">${a}</span>`)
    .join('');
  const delay = (0.04 * i).toFixed(2);

  return `
    <div class="card product shadow-sm reveal" style="animation-delay:${delay}s">
      <div class="img-wrap">
        <img
          src="${p.img}"
          alt="${p.name}"
          loading="lazy"
          decoding="async"
          width="600" height="800"
          sizes="(max-width: 575.98px) 78vw, (max-width: 991.98px) 44vw, 300px"
          ${i === 0 ? 'fetchpriority="high"' : ''}
        />
      </div>
      <div class="card-body">
        <div class="badge-row d-flex flex-wrap mb-1">
          <span class="badge-subcat">${p.subcat || 'Otros'}</span>
          ${aromaBadges}
        </div>
        <h3 class="title mb-0">${p.name}</h3>
        <div class="price fw-bold">$ ${Number(p.price || 0).toLocaleString('es-AR')}</div>
      </div>
      <div class="card-footer bg-transparent border-0 pt-0">
        <button class="btn btn-brand w-100" data-add="${p.id}" aria-label="Agregar ${p.name} al carrito">
          Agregar
        </button>
      </div>
    </div>
  `;
}

/* ---- Carruseles simples (Cuidados / Maquillaje / Regalos) ---- */
function renderCarouselSimple(rowId, items){
  const host = document.getElementById(rowId);
  if(!host) return;

  host.classList.add('swiper', 'products-row');
  host.setAttribute('aria-live', 'polite');
  host.setAttribute('role', 'region');
  host.setAttribute('aria-roledescription', 'carousel');
  host.setAttribute('aria-label', `Carrusel de ${rowId.replace('row-','').replace('-', ' ')}`);

  host.innerHTML = `
    <div class="swiper-wrapper">
      ${items.map((p,i) => `
        <div class="swiper-slide">
          ${cardProductHTML({
            ...p, category:'otros', aromas:[], subcat:p.subcat || '—', price:p.price || 0
          }, i)}
        </div>
      `).join('')}
    </div>
    <div class="swiper-pagination" aria-hidden="true"></div>
  `;

  initSwiperForRow(rowId, { loop:false });
  watchReveals(host);
}

/* ---- Reveal on Scroll (solo cards) ---- */
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('animate-fadeUp');
      entry.target.classList.remove('reveal');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });

function watchReveals(scope=document){
  scope.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
}

/* ---- Buscador ---- */
const searchForm = document.querySelector('form[role="search"]');
if (searchForm) {
  searchForm.addEventListener('submit', (e)=>{
    e.preventDefault();

    const input = document.getElementById('searchProducts');
    const q = (input && input.value ? input.value : '').toLowerCase().trim();

    if(!q){ 
      renderPerfumeria(currentFilters); 
      return; 
    }

    // limpiar estado de filtros al buscar 
    document.querySelectorAll('#perfumeria [data-subcat]').forEach(b=>{
      b.classList.remove('active');
      b.setAttribute('aria-pressed','false');
    });

    // resultados
    currentFilters.subcat='*';
    const filtered = products.filter(p =>
      p.category==='perfumeria' &&
      (p.name.toLowerCase().includes(q) || ((p.subcat||'').toLowerCase().includes(q)))
    );

    const container = document.getElementById('perfumeria-groups');
    const rowId = 'row-search';
    container.innerHTML = `
      <h3 class="subcat-heading animate-fadeUp">Resultados</h3>
      <div class="carousel-row">
        <button class="carousel-btn prev" data-target="${rowId}" aria-controls="${rowId}" aria-label="Anterior resultados">
          <i class="bi bi-chevron-left" aria-hidden="true"></i>
        </button>

        <div class="products-row swiper" id="${rowId}" role="region" aria-roledescription="carousel" aria-label="Carrusel de resultados">
          <div class="swiper-wrapper">
            ${filtered.map((p,i) => `
              <div class="swiper-slide">
                ${cardProductHTML(p,i)}
              </div>
            `).join('')}
          </div>
          <div class="swiper-pagination" aria-hidden="true"></div>
        </div>

        <button class="carousel-btn next" data-target="${rowId}" aria-controls="${rowId}" aria-label="Siguiente resultados">
          <i class="bi bi-chevron-right" aria-hidden="true"></i>
        </button>
      </div>`;

    initSwiperForRow(rowId, { loop:false });
    watchReveals(container);
  });
}


/* ---- FUNCIÓN ---- */
function Sumar(a, b) {
  return a + b;
}

/* ---- VARIABLES ---- */
const UMBRAL_MAYOR = 30000;
const UMBRAL_MENOR = 15000;
let tasaDesc10 = 0.10;
let tasaDesc5 = 0.05;

/* ---- CICLO: crear productsById ---- */
const productsById = {};
for (let p of products) {
  productsById[p.id] = p;
}



/* ---- CARRITO (persistente) ---- */
const CART_LS_KEY = "pb_cart_v1";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_LS_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_LS_KEY, JSON.stringify(cart));
}

let cart = loadCart();


/* ---- AGREGAR PRODUCTO ---- */
function addToCart(prod) {
  if (!prod || !prod.id) return;

  const existente = cart.find(i => i.id === prod.id);
  if (existente) {
    existente.qty++;
  } else {
    cart.push({ id: prod.id, name: prod.name || "Producto sin nombre", price: prod.price || 0, qty: 1 });
  }
  showToast("🛒 Producto agregado al carrito", "success");
  updateCart();
}

/* ---- UI helper: crea filas Subtotal/Descuento si no existen ---- */
function ensureCartSummaryRows(){
  const list = document.getElementById('cartItems');
  if (!list) return {};

  // El body del offcanvas es el padre del <ul id="cartItems">
  const body = list.parentElement;

  const upsert = (rowId, label, valueId) => {
    let row = document.getElementById(rowId);
    if (!row) {
      row = document.createElement('div');
      row.id = rowId;
      row.className = 'mt-2 d-flex justify-content-between small text-muted';
      row.innerHTML = `<span>${label}</span><span id="${valueId}">$ 0</span>`;

      // Insertar antes de la fila "Total" existente
      const totalRow = document.getElementById('cartTotal')?.parentElement;
      if (totalRow) body.insertBefore(row, totalRow);
      else body.appendChild(row);
    }
  };

  upsert('cartSubtotalRow', 'Subtotal:', 'cartSubtotal');
  upsert('cartDiscountRow', 'Descuento:', 'cartDiscount');

  return {
    subtotalEl: document.getElementById('cartSubtotal'),
    discountEl: document.getElementById('cartDiscount'),
    discountRow: document.getElementById('cartDiscountRow'),
  };
}

/* ---- ACTUALIZAR CARRITO ---- */
function updateCart() {
  const list  = document.getElementById('cartItems');
  const badge = document.getElementById('cartBadge');
  const floatCount = document.getElementById('floatingCartCount');
  const total = document.getElementById('cartTotal');
  if (!list) return;

  // Asegurar filas de Subtotal / Descuento en el offcanvas
  const summary = ensureCartSummaryRows();

  list.innerHTML = "";
  let subtotal = 0;

  for (const item of cart) {
    subtotal = Sumar(subtotal, item.price * item.qty);
    list.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        ${item.name} · x${item.qty}
        <div class="btn-group btn-group-sm ms-2" role="group" aria-label="Controles de cantidad">
          <button type="button" class="btn btn-outline-secondary" data-qty="-1" data-id="${item.id}" aria-label="Restar 1">−</button>
          <button type="button" class="btn btn-outline-secondary" data-qty="+1" data-id="${item.id}" aria-label="Sumar 1">+</button>
          <button type="button" class="btn btn-outline-danger" data-remove="${item.id}" aria-label="Eliminar producto">🗑️</button>
        </div>
        <span>$ ${Number(item.price * item.qty).toLocaleString('es-AR')}</span>
      </li>`;
  }

  if (badge) badge.textContent = cart.length;
  if (floatCount) floatCount.textContent = cart.length;

  /* ---- CONDICIONALES: DESCUENTOS ---- */
  let descuento = 0;
  let totalFinal = subtotal;

  if (subtotal >= UMBRAL_MAYOR) {
    descuento = subtotal * tasaDesc10;
    totalFinal = subtotal - descuento;
  } else if (subtotal >= UMBRAL_MENOR) {
    descuento = subtotal * tasaDesc5;
    totalFinal = subtotal - descuento;
  } 


  // Pintar Subtotal / Descuento / Total
  if (summary.subtotalEl) summary.subtotalEl.textContent = "$ " + subtotal.toLocaleString('es-AR');
  if (summary.discountEl) summary.discountEl.textContent = (descuento > 0 ? "- $ " : "$ ") + descuento.toLocaleString('es-AR');
  if (summary.discountRow) summary.discountRow.classList.toggle('d-none', descuento <= 0);

  if (total) total.textContent = "$ " + totalFinal.toLocaleString('es-AR');

  saveCart();


}

/* ---- Delegación click: Agregar al carrito ---- */
document.addEventListener('click', (e)=>{
  const addBtn = e.target && e.target.closest ? e.target.closest('[data-add]') : null;
  if (addBtn) {
    const id = addBtn.getAttribute('data-add');
    const all = [...products, ...productosCuidados, ...productosMaquillaje, ...productosRegalos];
    const prod = all.find(p => p.id === id);
    if (prod) addToCart(prod);
  }
});

/* ---- Vaciar carrito ---- */
document.getElementById('btnClearCart')?.addEventListener('click', ()=>{
  cart = [];
  updateCart();
  showToast("🧹 Carrito vacío", "info");
});

/* ---- Al abrir el carrito: mostrar alerta de descuento si corresponde ---- */
let _discountAlertShown = false;

(function initCartOpenAlert(){
  const offcanvasEl = document.getElementById('carrito');
  if (!offcanvasEl) return;

  // cuando se abre el offcanvas
  offcanvasEl.addEventListener('show.bs.offcanvas', () => {
    const subtotal = cart.reduce((s, item) => s + (item.price * item.qty), 0);
    let porcentaje = 0;

    if (subtotal >= UMBRAL_MAYOR) porcentaje = 10;
    else if (subtotal >= UMBRAL_MENOR) porcentaje = 5;

    if (porcentaje > 0 && !_discountAlertShown) {
      showToastMessage(`🎉 ¡Felicitaciones! Obtuviste un ${porcentaje}% de descuento en tu compra.`);
      _discountAlertShown = true;
    }
  });

  // al cerrar el offcanvas, se permite volver a mostrar la alerta en la próxima apertura
  offcanvasEl.addEventListener('hidden.bs.offcanvas', () => {
    _discountAlertShown = false;
  });
})();



/* ---- CHECKOUT POR WHATSAPP ----*/
const WHATSAPP_PHONE = '5491151039074'; 

const formatAR = n => "$ " + Number(n).toLocaleString('es-AR');
const cartTotal = () => cart.reduce((s,p) => s + (Number(p.price||0) * (p.qty || 1)), 0);

// mostrar/ocultar bloque de dirección según método
(function initEnvioToggle(){
  const metodoEnvio = document.getElementById('metodoEnvio');
  const bloqueDireccion = document.getElementById('bloqueDireccion');
  if(!metodoEnvio || !bloqueDireccion) return;

  const toggle = () => {
    if (metodoEnvio.value === 'andreani') {
      bloqueDireccion.classList.remove('d-none');
    } else {
      bloqueDireccion.classList.add('d-none');
    }
  };
  metodoEnvio.addEventListener('change', toggle);
  toggle();
})();

function buildWhatsAppMessageOrError() {
  const nombreEl = document.getElementById('clienteNombre');
  const metodoEl = document.getElementById('metodoEnvio');

  const nombre = nombreEl?.value?.trim() || '';
  const metodo = metodoEl?.value || 'retiro';

  if (!nombre) {
    return { error: 'Por favor, ingresá tu nombre.' };
  }

  let envioTxt = 'Método de envío: Retiro en domicilio del vendedor';
  let dir = { calle:'', ciudad:'', prov:'', cp:'', notas:'' };

  if (metodo === 'andreani') {
    envioTxt = 'Método de envío: Envío a domicilio (Andreani)';
    dir.calle = document.getElementById('dirCalle')?.value?.trim() || '';
    dir.ciudad = document.getElementById('dirCiudad')?.value?.trim() || '';
    dir.prov  = document.getElementById('dirProvincia')?.value?.trim() || '';
    dir.cp    = document.getElementById('dirCP')?.value?.trim() || '';
    dir.notas = document.getElementById('dirNotas')?.value?.trim() || '';

    if (!dir.calle || !dir.ciudad || !dir.prov || !dir.cp) {
      return { error: 'Completá calle y número, ciudad, provincia y código postal para el envío por Andreani.' };
    }
  }

  const total = formatAR(cartTotal());
  const lines = cart.map(p => `• ${p.name} — ${formatAR(p.price)}`).join('\n');

  const direccionBloque = (metodo === 'andreani')
    ? `\nDirección:\n${dir.calle}\n${dir.ciudad}, ${dir.prov} (CP ${dir.cp})${dir.notas ? `\nRef.: ${dir.notas}` : ''}\n`
    : '';

  const msg =
`Hola! Quiero finalizar mi compra:

${lines}

Total: ${total}

Nombre: ${nombre}
${envioTxt}
${direccionBloque}
¿Podemos coordinar el pago?`;

  return { text: encodeURIComponent(msg) };
}

function checkoutViaWhatsApp(){
  if (cart.length === 0) {
  showToast("⚠️ No hay productos en el carrito", "error");
  return;
}

  const result = buildWhatsAppMessageOrError();
  if (result.error) { showToast("🚨 Ocurrió un error. Intentá nuevamente", "error"); return; }

  const primary  = `https://wa.me/${WHATSAPP_PHONE}?text=${result.text}`;
  const fallback = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${result.text}`;

  // intento abrir en nueva pestaña; si el bloqueador lo impide, redirijo en la misma
  showToast("✅ Compra realizada con éxito", "success");
  const win = window.open(primary, '_blank', 'noopener,noreferrer');
  if (!win) window.location.href = fallback;
}


// --- Enlazar botón de checkout ---
const checkoutBtn = document.getElementById('btnCheckout');
if (checkoutBtn) {
  checkoutBtn.type = 'button'; 
  checkoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    checkoutViaWhatsApp();
  });
}

document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  checkoutViaWhatsApp();
});

/* ---- BIENVENIDA (UNIFICADO) ---- */
(function initWelcomeUnified() {
  document.addEventListener("DOMContentLoaded", () => {
    const modalEl = document.getElementById("welcomeModal");
    const startBtn = document.getElementById("welcomeStart");
    const nameInput = document.getElementById("welcomeName");

    // flags 
    const seen =
      sessionStorage.getItem("pb_welcome_seen") ||
      sessionStorage.getItem("pb_welcome_done");

    // nombre guardado 
    const savedName = (localStorage.getItem("nombreUsuario") || "").trim();

    const saludoFinal = (nombre) => {
      alert(
        `Gracias por visitarnos, ${nombre}. ¡Explorá nuestros productos y encontrá tu próxima fragancia favorita!`
      );
    };

    const showToast = (nombre) => {
      const toastEl = document.getElementById("welcomeToast");
      const toastMsg = document.getElementById("welcomeToastMsg");
      if (!toastEl || typeof bootstrap === "undefined") return;

      if (toastMsg) {
        toastMsg.textContent = `Gracias por visitarnos, ${nombre}. ¡Explorá nuestros productos y encontrá tu próxima fragancia favorita!`;
      }
      const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3500 });
      toast.show();
    };

    // --- Fallback si NO hay bootstrap o NO hay modal  ---
    if (!modalEl || !window.bootstrap) {
      // Si ya hay nombre guardado y ya se mostró esta sesión, no molestamos
      if (savedName && seen) return;

      // Si hay nombre guardado pero no se mostró en esta sesión: saludo 1 vez
      if (savedName && !seen) {
        sessionStorage.setItem("pb_welcome_seen", "1");
        sessionStorage.setItem("pb_welcome_done", "1");
        saludoFinal(savedName);
        return;
      }

      // Pedir nombre por prompt hasta que haya algo 
      let nombreUsuario = "";
      while (!nombreUsuario) {
        nombreUsuario =
          prompt(
            "¡Bienvenidos a Pura Belleza! 💄💋\nUn universo de cosmética, fragancias y bienestar te espera.\n\nPor favor, ingresá tu nombre para comenzar:"
          ) || "";
        nombreUsuario = nombreUsuario.trim();
        if (!nombreUsuario) alert("Por favor, escribí tu nombre para continuar ✨");
      }

      localStorage.setItem("nombreUsuario", nombreUsuario);
      sessionStorage.setItem("pb_welcome_seen", "1");
      sessionStorage.setItem("pb_welcome_done", "1");
      saludoFinal(nombreUsuario);
      return;
    }

    // --- Con Bootstrap ---
    // Si ya se mostró esta sesión, no se hace nada
    if (seen) return;

    // Si ya hay nombre guardado, no se muetra modal 
  
    if (savedName) {
      sessionStorage.setItem("pb_welcome_seen", "1");
      sessionStorage.setItem("pb_welcome_done", "1");
      showToast(savedName);
      return;
    }

    // Si faltan controles del modal, no se puede continuar (evita errores)
    if (!startBtn || !nameInput) return;

    // Modal 
    const modal = new bootstrap.Modal(modalEl, { backdrop: "static", keyboard: false });

    // Focus al abrir 
    modalEl.addEventListener("shown.bs.modal", () => nameInput.focus());

    // Quitar invalid al tipear 
    nameInput.addEventListener("input", () => nameInput.classList.remove("is-invalid"));

    const aceptar = () => {
      const nombre = (nameInput.value || "").trim();

      if (!nombre) {
        nameInput.classList.add("is-invalid");
        nameInput.focus();
        return;
      }

      // Guardar nombre 
      localStorage.setItem("nombreUsuario", nombre);

      // Marcar sesión 
      sessionStorage.setItem("pb_welcome_seen", "1");
      sessionStorage.setItem("pb_welcome_done", "1");

      // Cerrar modal
      modal.hide();

      // Toast 
      showToast(nombre);

      // Alert final 
      saludoFinal(nombre);
    };

    // Click 
    startBtn.addEventListener("click", aceptar);

    // Enter 
    nameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        aceptar();
      }
    });

    // Mostrar modal con delay 
    setTimeout(() => modal.show(), 800);
  });
})();

/* ---- Inicio ---- */
document.addEventListener('DOMContentLoaded', ()=>{
  // Animación en TODOS los títulos (WOW + Animate.css)
  applyTitleAnimations();


  // Filtros perfumería (accesibles)
  document.querySelectorAll('#perfumeria [data-subcat]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      // limpiar estado visual + accesible
      document.querySelectorAll('#perfumeria [data-subcat]').forEach(b=>{
        b.classList.remove('active');
        b.setAttribute('aria-pressed','false');
      });

      // activar botón clickeado
      btn.classList.add('active');
      btn.setAttribute('aria-pressed','true');

      // aplicar filtro
      currentFilters.subcat = btn.dataset.subcat;
      renderPerfumeria(currentFilters);
    });
  });

  // Filtro por aroma 
  document.querySelectorAll('#aromaMenu [data-aroma]').forEach(item=>{
    item.addEventListener('click', ()=>{
      currentFilters.aroma = item.dataset.aroma;
      renderPerfumeria(currentFilters);
    });


  });

  // Pintar contenido
  renderPerfumeria();
  renderCarouselSimple('row-cuidados',   productosCuidados);
  renderCarouselSimple('row-maquillaje', productosMaquillaje);
  renderCarouselSimple('row-regalos',    productosRegalos);

    // ---- Simulador DOM: UI sin prompt (inyecta input + botones) ----
  });




/* Pura Belleza - JavaScript principal (sin JS inline / sin var)*/

/* --- HERO VIDEO MOBILE ---*/
(function () {
  const isMobile =
    window.matchMedia("(max-width: 575.98px)").matches ||
    window.matchMedia("(hover: none) and (pointer: coarse)").matches;

  if (!isMobile) return;

  const video = document.querySelector(".hero-video video");
  if (!video) return;

  video.muted = true;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");

  const tryPlay = () => video.play().catch(() => {});
  tryPlay();

  window.addEventListener(
    "touchstart",
    () => tryPlay(),
    { once: true, passive: true }
  );
})();

/* ---- CONSIGNA ARRAYS (find / filter / map) SIN PROMPT ---- */
(function consignaArraysDOM() {
  const productosAll = [
    ...products,
    ...productosCuidados,
    ...productosMaquillaje,
    ...productosRegalos
  ];

  const IVA = 0.21;

  function setMsg(text) {
    const msg = document.getElementById("simuladorMensaje");
    if (msg) msg.textContent = text;
  }

  function clearList() {
    const list = document.getElementById("simuladorResultados");
    if (list) list.innerHTML = "";
  }

  function renderList(items, limit = 8) {
    const list = document.getElementById("simuladorResultados");
    if (!list) return;
    list.innerHTML = "";

    items.slice(0, limit).forEach((p) => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between";
      li.innerHTML = `<span>${p.name || "Sin nombre"}</span><span>$ ${Number(p.price || 0).toLocaleString("es-AR")}</span>`;
      list.appendChild(li);
    });
  }

  function runFindById(id) {
    const cleanId = (id || "").trim();
    clearList();

    if (!cleanId) {
      setMsg("Ingresá un ID para buscar.");
      showToastMessage("Ingresá un ID (ej: pf1, kr1, cd1, mq1, rg1).");
      return;
    }

    const found = productosAll.find(p => p.id === cleanId);

    if (!found) {
      setMsg("No se encontró ningún producto con ese ID.");
      showToastMessage("No se encontró ningún producto con ese ID.");
      return;
    }

    setMsg("Producto encontrado ✅");
    renderList([found], 1);
  }

  function runFilterByName(texto) {
    const q = (texto || "").trim().toLowerCase();
    clearList();

    if (!q) {
      setMsg("Ingresá una palabra para filtrar por nombre.");
      showToastMessage("Ingresá una palabra para filtrar.");
      return;
    }

    const filtered = productosAll.filter(p =>
      (p.name || "").toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      setMsg("No hubo coincidencias con ese texto.");
      showToastMessage("No se encontraron productos con ese texto.");
      return;
    }

    setMsg(`Filtrado: ${filtered.length} producto(s) encontrado(s).`);
    renderList(filtered, 8);
  }

  function runMapIVA() {
    clearList();

    const productosConIVA = productosAll.map(p => ({
      ...p,
      price: Math.round(Number(p.price || 0) * (1 + IVA))
    }));

    setMsg("Precios con IVA 21% (map) ✅ (mostrando ejemplo)");
    showToastMessage("IVA 21% aplicado (map).");

    renderList(productosConIVA, 8);
  }

  function initConsignaUI() {
    const box = document.getElementById("btnSimulador")?.closest(".p-3");
    if (!box) return;

    // evitar duplicados
    if (document.getElementById("consignaArraysPanel")) return;

    const panel = document.createElement("div");
    panel.id = "consignaArraysPanel";
    panel.className = "mt-3 pt-3 border-top";

    panel.innerHTML = `
      <h4 class="h6 mb-2">Consigna Arrays (find / filter / map)</h4>

      <div class="row g-2 align-items-end">
        <div class="col-12 col-md-4">
          <label class="form-label small mb-1" for="consignaAction">Acción</label>
          <select id="consignaAction" class="form-select form-select-sm">
            <option value="find">Find: buscar por ID</option>
            <option value="filter">Filter: filtrar por nombre</option>
            <option value="map">Map: aplicar IVA 21%</option>
          </select>
        </div>

        <div class="col-12 col-md-5">
          <label class="form-label small mb-1" for="consignaInput">Dato</label>
          <input id="consignaInput" class="form-control form-control-sm" placeholder="ID (pf1) o palabra (kaiak)...">
          <div class="form-text">Para “Map” no hace falta completar nada.</div>
        </div>

        <div class="col-12 col-md-3 d-grid">
          <button id="consignaRun" type="button" class="btn btn-brand btn-sm">Ejecutar</button>
        </div>
      </div>
    `;

    box.appendChild(panel);

    const actionEl = document.getElementById("consignaAction");
    const inputEl = document.getElementById("consignaInput");
    const runBtn = document.getElementById("consignaRun");

    const updatePlaceholder = () => {
      const a = actionEl.value;
      if (a === "find") inputEl.placeholder = "Ej: pf1, kr1, cd1, mq1, rg1";
      if (a === "filter") inputEl.placeholder = "Ej: kaiak, luna, gloss...";
      if (a === "map") inputEl.placeholder = "No hace falta completar";
    };

    actionEl.addEventListener("change", updatePlaceholder);
    updatePlaceholder();

    const run = () => {
      const a = actionEl.value;
      const v = inputEl.value;

      if (a === "find") runFindById(v);
      else if (a === "filter") runFilterByName(v);
      else if (a === "map") runMapIVA();
    };

    runBtn.addEventListener("click", run);
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        run();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", initConsignaUI);
    updateCart(); // pinta el carrito cargado desde localStorage

})();


// Cart qty/remove (delegación)

(function bindCartQtyRemoveOnce(){
  if (window.__pb_cart_qty_remove_bound) return;
  window.__pb_cart_qty_remove_bound = true;

  function removeOne(id) {
    const beforeLen = cart.length;

    cart = cart
      .map((it) => (it.id === id ? { ...it, qty: (it.qty || 0) - 1 } : it))
      .filter((it) => (it.qty || 0) > 0);

    saveCart();
    updateCart();

    const afterLen = cart.length;
    if (afterLen < beforeLen) showToast("❌ Producto eliminado del carrito", "info");
    else showToast("🔄 Cantidad actualizada", "info");
  }

  function removeItem(id) {
    const beforeLen = cart.length;
    cart = cart.filter((it) => it.id !== id);

    saveCart();
    updateCart();

    const afterLen = cart.length;
    if (afterLen < beforeLen) showToast("❌ Producto eliminado del carrito", "info");
  }

  document.addEventListener("click", (e) => {
    const qtyBtn = e.target?.closest?.("[data-qty][data-id]");
    if (qtyBtn) {
      const id = qtyBtn.getAttribute("data-id");
      const delta = qtyBtn.getAttribute("data-qty");

      if (!id) return;

      if (delta === "+1") {
        // sumar 1 (similar a addToCart pero por id)
        const idx = cart.findIndex((it) => it.id === id);
        if (idx >= 0) {
          cart[idx] = { ...cart[idx], qty: (cart[idx].qty || 0) + 1 };
          saveCart();
          updateCart();
          showToast("🔄 Cantidad actualizada", "info");
        }
        return;
      }

      if (delta === "-1") {
        removeOne(id);
        return;
      }
    }

    const rmBtn = e.target?.closest?.("[data-remove]");
    if (rmBtn) {
      const id = rmBtn.getAttribute("data-remove");
      if (!id) return;
      removeItem(id);
    }
  });
})();

