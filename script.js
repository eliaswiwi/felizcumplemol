// --- GLOBOS CON LAZOS ---
const balloonsLayer = document.getElementById('balloonsLayer');
const coloresGlobos = ['pink', 'cyan', 'red'];

function crearGlobo() {
  if (!balloonsLayer) return;
  const wrap = document.createElement('div');
  wrap.className = 'balloon-wrap';
  const left = Math.random() * 94;
  const duration = Math.random() * 7 + 10;
  const scale = Math.random() * 0.35 + 0.75;
  const color = coloresGlobos[Math.floor(Math.random() * coloresGlobos.length)];

  wrap.style.left = left + '%';
  wrap.style.animationDuration = duration + 's';
  wrap.style.transform = 'scale(' + scale + ')';

  const globo = document.createElement('div');
  globo.className = 'balloon ' + color;

  const lazo = document.createElement('div');
  lazo.className = 'ribbon-bow';
  const nudo = document.createElement('div');
  nudo.className = 'ribbon-knot';
  lazo.appendChild(nudo);

  const colas = document.createElement('div');
  colas.className = 'ribbon-tails';

  wrap.appendChild(globo);
  wrap.appendChild(lazo);
  wrap.appendChild(colas);

  balloonsLayer.appendChild(wrap);
  setTimeout(function() { wrap.remove(); }, duration * 1000);
}

for (let i = 0; i < 8; i++) {
  setTimeout(crearGlobo, i * 900);
}
setInterval(crearGlobo, 2200);

// --- TORTA Y CARTA ---
let velasEncendidas = true;
function apagarVelas() {
  if (!velasEncendidas) return;
  document.getElementById('flame1').classList.add('blown');
  document.getElementById('flame2').classList.add('blown');
  document.getElementById('wishText').textContent = '🎉 ¡DESEO PEDIDO! ¡FELICES 19, TE AMO MUCHO! 🎉';
  velasEncendidas = false;
  lanzarConfeti();
}

function abrirCarta() {
  document.getElementById('carta').style.display = 'block';
  document.getElementById('btnCarta').style.display = 'none';
  lanzarConfeti();
}

// --- CONFETI ---
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let particulas = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function lanzarConfeti() {
  const colores = ['#38bdf8', '#ec4899', '#ef4444', '#facc15', '#ffffff'];
  for (let i = 0; i < 110; i++) {
    particulas.push({
      x: Math.random() * canvas.width,
      y: -10,
      r: Math.random() * 6 + 4,
      d: Math.random() * 4 + 2,
      color: colores[Math.floor(Math.random() * colores.length)]
    });
  }
}

function animarConfeti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particulas.forEach(function(p, i) {
    p.y += p.d;
    p.x += Math.sin(p.y * 0.03) * 1.5;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    if (p.y > canvas.height) particulas.splice(i, 1);
  });
  requestAnimationFrame(animarConfeti);
}

animarConfeti();

// --- REPRODUCTORES DE YOUTUBE ---
const canciones = [
  { id: '24nGiql-_wE', titulo: 'Mi pedazo de sol — Tacones Rojos ❤️' },
  { id: 'pmLwhdpWvsI', titulo: 'BoyWithUke — Lovely ✨' },
  { id: 'T4hdylUvBkA', titulo: 'Jósean Log — Si Hay Algo 🧡' },
  { id: 't1dvrcqlQgI', titulo: 'New West — Those Eyes 👀💕' },
  { id: '_ui5y4ZfTR0', titulo: 'BoyWithUke — Hazel Eyes 💫' },
  { id: 'kXHGlUdoJvQ', titulo: 'Welcome Home Cycles 🎵' }
];

const musicGrid = document.getElementById('musicGrid');
const ytBase = [104,116,116,112,115,58,47,47,119,119,119,46,121,111,117,116,117,98,101,46,99,111,109,47,101,109,98,101,100,47].map(function(c) { return String.fromCharCode(c); }).join('');

if (musicGrid) {
  canciones.forEach(function(cancion) {
    const card = document.createElement('div');
    card.className = 'video-card';

    const wrapper = document.createElement('div');
    wrapper.className = 'video-wrapper';

    const iframe = document.createElement('iframe');
    iframe.src = ytBase + cancion.id;
    iframe.title = cancion.titulo;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;

    const title = document.createElement('div');
    title.className = 'video-title';
    title.textContent = cancion.titulo;

    wrapper.appendChild(iframe);
    card.appendChild(wrapper);
    card.appendChild(title);
    musicGrid.appendChild(card);
  });
}

// --- DIBUJO PRINCIPAL EN GRANDE ---
const galleryGrid = document.getElementById('galleryGrid');
const catUrl = [104,116,116,112,115,58,47,47,102,105,108,101,115,46,99,97,116,98,111,120,46,109,111,101,47,113,117,50,106,108,118,46,112,110,103].map(function(c) { return String.fromCharCode(c); }).join('');

if (galleryGrid) {
  galleryGrid.style.display = 'flex';
  galleryGrid.style.justifyContent = 'center';

  const card = document.createElement('div');
  card.className = 'photo-card';
  card.style.maxWidth = '540px';
  card.style.width = '100%';

  const img = document.createElement('img');
  img.src = catUrl;
  img.alt = 'Nuestra boda';
  img.style.height = 'auto';

  const p = document.createElement('p');
  p.textContent = 'Nuestra boda... fue el día más importante que celebré contigo, ahora estoy celebrando el día en el que el amor de mi vida con el que me casé nació... ❤️💕💖';
  p.style.fontSize = '1.08rem';
  p.style.fontWeight = '600';

  card.appendChild(img);
  card.appendChild(p);
  galleryGrid.appendChild(card);
}

// --- MINIJUEGO DE SOBRES ESCONDIDOS ---
const sobresEscondidos = [
  { id: 1, top: '18%', left: '8%', titulo: 'SECRETO #1 ENCONTRADO 💌', texto: 'TI AMOOOOOO WAAAAAAAADE :p' },
  { id: 2, top: '32%', right: '7%', titulo: 'SECRETO #2 ENCONTRADO ✨', texto: 'Sabias que te amo???? :3' },
  { id: 3, top: '52%', left: '5%', titulo: 'SECRETO #3 ENCONTRADO 💖', texto: 'Aveces apesar de lo malo intento siempre hacer todo para que mejore...' },
  { id: 4, top: '68%', right: '6%', titulo: 'SECRETO #4 ENCONTRADO 💍', texto: 'TE ADORO WAAAAAAAWAAAAAAA' },
  { id: 5, top: '82%', left: '9%', titulo: 'SECRETO #5 ENCONTRADO 🥺', texto: 'Te gusto mi regalo? ;v;' },
  { id: 6, top: '92%', right: '8%', titulo: 'SECRETO #6 ENCONTRADO 🎉', texto: 'PIENSA RAPIDO!!! -le da un besito-' }
];

document.body.style.position = 'relative';
let encontrados = 0;

const hud = document.createElement('div');
hud.className = 'secret-hud';
hud.textContent = 'SOBRES SECRETOS: 0 / ' + sobresEscondidos.length + ' 💌';
document.body.appendChild(hud);

const modalBg = document.createElement('div');
modalBg.className = 'secret-modal-bg';
modalBg.innerHTML = '<div class="secret-modal"><h3 id="modalTitle"></h3><p id="modalText"></p><button class="btn" id="closeModalBtn">GUARDAR NOTA ❤️</button></div>';
document.body.appendChild(modalBg);

document.getElementById('closeModalBtn').addEventListener('click', function() {
  modalBg.classList.remove('active');
});

sobresEscondidos.forEach(function(item) {
  const btn = document.createElement('div');
  btn.className = 'hidden-envelope';
  btn.textContent = '💌';
  btn.title = '¡Encontraste un sobre secreto!';
  btn.style.top = item.top;
  if (item.left) btn.style.left = item.left;
  if (item.right) btn.style.right = item.right;

  btn.addEventListener('click', function() {
    if (!btn.classList.contains('found')) {
      btn.classList.add('found');
      btn.textContent = '💖';
      encontrados++;
      hud.textContent = 'SOBRES SECRETOS: ' + encontrados + ' / ' + sobresEscondidos.length + ' 💌';
      if (encontrados === sobresEscondidos.length) {
        hud.textContent = '🎉 ¡ENCONTRASTE TODOS LOS SOBRES (' + encontrados + '/' + sobresEscondidos.length + ')! 🎉';
      }
    }
    document.getElementById('modalTitle').textContent = item.titulo;
    document.getElementById('modalText').textContent = item.texto;
    modalBg.classList.add('active');
    lanzarConfeti();
  });

  document.body.appendChild(btn);
});