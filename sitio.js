/* Funcionamiento del sitio. Los textos que cambian están en contenido.js. */
{
const $ = (id) => document.getElementById(id);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const escapar = (t = '') => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/* ----- Aros: trazo que se adelgaza, como en el logo ----- */
const elipse = (rx, ry, x, y) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`;
const aro = (color, { rx = 100, ry = 100, grosor = 4, giro = 0, x = 0, y = 0, desde = -70 } = {}) =>
  `<g transform="translate(${x} ${y}) rotate(${giro})"><path style="--desde:${desde}deg" fill="${color}" fill-rule="evenodd" d="${elipse(rx, ry, 0, 0)}${elipse(rx - grosor / 2, ry - grosor / 2, grosor / 2 - 0.2, 0)}"/></g>`;

/* El borde de la foto es un círculo de radio 100; los aros lo rodean. */
const lienzoArco = (dibujo) => `<svg viewBox="-100 -100 200 200" aria-hidden="true">${dibujo}</svg>`;
const arcoLogo = lienzoArco(
  aro('var(--violeta)', { rx: 101, ry: 104, grosor: 2.4, giro: 14, x: -5, y: 3, desde: 40 }) +
  aro('var(--marino)', { rx: 102, ry: 100, grosor: 3.4, giro: -16, x: -2.5, y: -4, desde: -50 }) +
  aro('var(--rojo)', { rx: 100, ry: 102, grosor: 3.6, giro: 10, x: -2.6, y: 5, desde: 60 }) +
  aro('var(--celeste)', { rx: 101, ry: 101, grosor: 3, giro: -6, x: 0.4, y: -3, desde: -40 }) +
  aro('var(--verde)', { rx: 100, ry: 103, grosor: 3.4, giro: 20, x: 0.6, y: 2, desde: 50 }));
const arcoPagina = lienzoArco(
  aro('#fff', { rx: 101, ry: 103, grosor: 2, giro: 16, x: -4, y: 4, desde: 50 }) +
  aro('var(--marino)', { rx: 101, ry: 101, grosor: 4.4, giro: -10, x: -0.4, y: -2, desde: -50 }));
const aroPuerta = `<svg viewBox="-104 -104 208 208" aria-hidden="true">${aro('currentColor', { rx: 100, ry: 97, grosor: 15, giro: 140 })}${aro('currentColor', { rx: 94, ry: 99, grosor: 3, giro: 20, x: 3, y: -2 })}</svg>`;
document.querySelectorAll('[data-arco]').forEach((e) => { e.innerHTML = arcoPagina; });
document.querySelectorAll('[data-aro]').forEach((e) => { e.innerHTML = aroPuerta; });

/* ----- Formatos sobre una jornada de 8 horas: cada arco dura lo que dura la sesión ----- */
const arcoHoras = (h, r) => {
  const largo = 2 * Math.PI * r;
  const inicio = 15 / r; /* deja la etiqueta dentro del arco */
  return `<g data-arco-horas="${h}"><circle r="${r}" class="riel"/><circle r="${r}" class="tramo" stroke-dasharray="${largo * h / 8} ${largo}" transform="rotate(-90)"/><text x="${r * Math.sin(inicio)}" y="${-r * Math.cos(inicio)}" dy=".35em">${h} h</text></g>`;
};
$('jornada').innerHTML = `<svg viewBox="-250 -250 500 500" role="img" aria-label="Sobre una jornada de 8 horas, la charla ocupa 1, el taller 3 y el intensivo las 8">${arcoHoras(8, 220)}${arcoHoras(3, 160)}${arcoHoras(1, 100)}</svg>`;
document.querySelectorAll('[data-formato]').forEach((li) => {
  const marcar = (h) => { $('jornada').dataset.activo = h; };
  li.addEventListener('pointerenter', () => marcar(li.dataset.formato));
  li.addEventListener('pointerleave', () => marcar(''));
  li.addEventListener('focusin', () => marcar(li.dataset.formato));
  li.addEventListener('focusout', () => marcar(''));
});

/* ----- Banners ----- */
const pista = $('banners');
pista.innerHTML = CONTENIDO.banners.map((b, i) => {
  const t = i ? 'h2' : 'h1';
  return `<article class="hero banner"><div class="hero-foto"><img src="${escapar(b.imagen)}" alt="${escapar(b.descripcion)}"></div><div class="arco">${arcoLogo}</div><div class="ancho"><div class="texto"><${t} class="titular">${escapar(b.titulo)}</${t}><p>${escapar(b.texto)}</p>${b.boton ? `<a class="boton" href="${escapar(b.enlace)}">${escapar(b.boton)}</a>` : ''}</div></div></article>`;
}).join('');
const total = CONTENIDO.banners.length;
if (total > 1) {
  $('control-banners').hidden = false;
  let pausado = quieto;
  const actual = () => Math.round(pista.scrollLeft / pista.clientWidth);
  const ir = (n) => pista.scrollTo({ left: ((n + total) % total) * pista.clientWidth, behavior: quieto ? 'auto' : 'smooth' });
  const pausar = (p) => { pausado = p; $('banner-pausa').textContent = p ? 'Reanudar' : 'Pausar'; };
  pausar(pausado);
  $('banner-antes').onclick = () => { pausar(true); ir(actual() - 1); };
  $('banner-despues').onclick = () => { pausar(true); ir(actual() + 1); };
  $('banner-pausa').onclick = () => pausar(!pausado);
  pista.addEventListener('pointerdown', () => pausar(true));
  pista.addEventListener('focusin', () => pausar(true));
  setInterval(() => { if (!pausado && !document.hidden && pista.clientWidth) ir(actual() + 1); }, CONTENIDO.segundosPorBanner * 1000);
}

/* ----- Carruseles de fotos ----- */
document.querySelectorAll('[data-fotos]').forEach((carrusel) => {
  const lista = carrusel.querySelector('ul');
  const botones = [...carrusel.querySelectorAll('[data-paso]')];
  lista.innerHTML = CONTENIDO.fotos[carrusel.dataset.fotos].map((f) =>
    `<li style="--r:${f.ancho / f.alto}"><img src="${escapar(f.imagen)}" alt="${escapar(f.descripcion)}" loading="lazy" width="${+f.ancho}" height="${+f.alto}" style="object-position:${escapar(f.encuadre)}"></li>`).join('');
  const fin = () => lista.scrollWidth - lista.clientWidth;
  const revisar = () => {
    botones[0].disabled = lista.scrollLeft < 4;
    botones[1].disabled = lista.scrollLeft > fin() - 4;
  };
  const mover = (paso) => {
    const inicios = [...lista.children].map((li) => Math.min(li.offsetLeft, fin()));
    const x = lista.scrollLeft;
    const destino = paso > 0 ? inicios.find((i) => i > x + 4) : inicios.findLast((i) => i < x - 4);
    if (destino !== undefined) lista.scrollTo({ left: destino, behavior: quieto ? 'auto' : 'smooth' });
  };
  botones.forEach((b) => { b.onclick = () => mover(+b.dataset.paso); });
  lista.addEventListener('keydown', (e) => {
    const paso = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (paso) { e.preventDefault(); mover(paso); }
  });
  lista.addEventListener('scroll', revisar, { passive: true });
  new ResizeObserver(revisar).observe(lista);
});

/* ----- Speakers ----- */
const mostrarSpeakers = (tema) => {
  $('speakers').innerHTML = CONTENIDO.speakers.filter((s) => !tema || s.tema === tema).map((s) =>
    `<li><button data-speaker="${escapar(s.id)}"><img src="speakers/${escapar(s.id)}.jpg" alt="" loading="lazy" width="560" height="700"><strong>${escapar(s.nombre)}</strong><span>${escapar(s.lema)}</span></button></li>`).join('');
  document.querySelectorAll('#filtro button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tema === tema));
};
$('filtro').innerHTML = ['', ...CONTENIDO.temas].map((t) => `<button data-tema="${escapar(t)}">${escapar(t || 'Todos')}</button>`).join('');
$('filtro').onclick = (e) => { const b = e.target.closest('button'); if (b) mostrarSpeakers(b.dataset.tema); };
mostrarSpeakers('');

const ficha = $('ficha');
$('speakers').onclick = (e) => {
  const b = e.target.closest('[data-speaker]');
  if (!b) return;
  const s = CONTENIDO.speakers.find((x) => x.id === b.dataset.speaker);
  $('ficha-foto').src = `speakers/${s.id}.jpg`;
  $('ficha-foto').alt = `Retrato de ${s.nombre}`;
  $('ficha-nombre').textContent = s.nombre;
  $('ficha-lema').textContent = s.lema;
  $('ficha-bio').textContent = s.bio;
  $('ficha-charlas').innerHTML = s.charlas.map((c) => `<li>${escapar(c)}</li>`).join('');
  const sinTitulo = s.nombre.replace(/^(Prof|Dra?)\. /, '');
  $('ficha-invitar').textContent = `Invitar a ${sinTitulo}`;
  $('ficha-invitar').dataset.contacto = `Me interesa invitar a ${sinTitulo}.`;
  ficha.showModal();
  ficha.scrollTop = 0;
};
$('ficha-cerrar').onclick = () => ficha.close();
ficha.onclick = (e) => { if (e.target === ficha) ficha.close(); };

/* ----- Páginas ----- */
const paginas = [...document.querySelectorAll('[data-pagina]')];
const suave = quieto ? 'auto' : 'smooth';
/* Direcciones de la primera propuesta */
const antiguas = { 'technology-transformation': 'consultoria-estrategica', 'ruedas-de-comercio': 'consultoria-estrategica' };
const irAContacto = (behavior) => $('contacto').scrollIntoView({ behavior });
const mostrar = (inicial) => {
  const pedido = antiguas[location.hash.slice(1)] || location.hash.slice(1);
  if (pedido === 'contenido') return;
  const pagina = paginas.find((p) => p.dataset.pagina === pedido) || paginas[0];
  paginas.forEach((p) => { p.hidden = p !== pagina; });
  document.querySelectorAll('#menu a').forEach((a) => {
    if (a.hash.slice(1) === pagina.dataset.pagina) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  document.querySelectorAll('video').forEach((v) => v.pause());
  const titulo = pagina.querySelector('h1');
  document.title = pagina === paginas[0] ? 'SoftPower Connections' : `${titulo.textContent} | SoftPower Connections`;
  if (pedido === 'contacto') irAContacto('auto');
  else if (!inicial) { scrollTo(0, 0); titulo.tabIndex = -1; titulo.focus({ preventScroll: true }); }
};
addEventListener('hashchange', () => mostrar(false));
mostrar(true);

document.querySelectorAll('[data-ir]').forEach((b) => { b.onclick = () => $(b.dataset.ir).scrollIntoView({ behavior: suave }); });

/* ----- Contacto: el botón deja el comentario empezado ----- */
let sugerido = '';
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-contacto]');
  if (!b) return;
  if (ficha.open) ficha.close();
  const campo = $('f-comentario');
  if (b.dataset.contacto && (!campo.value.trim() || campo.value === sugerido)) {
    campo.value = sugerido = b.dataset.contacto;
    campo.dispatchEvent(new Event('input', { bubbles: true }));
  }
  irAContacto(suave);
  $('f-nombre').focus({ preventScroll: true });
});

$('formulario').onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target, estado = $('f-estado');
  const campos = [f.nombre, f.correo, f.comentario];
  campos.forEach((c) => c.setAttribute('aria-invalid', !c.value.trim() || !c.checkValidity()));
  const mal = campos.find((c) => c.getAttribute('aria-invalid') === 'true');
  if (mal) {
    estado.textContent = mal === f.correo ? 'Escribe un correo válido para poder responderte.' : `Completa el campo ${mal.name}.`;
    mal.focus();
    return;
  }
  if (!CONTENIDO.claveFormulario) {
    estado.textContent = 'El formulario aún no está conectado a un correo. Tu mensaje no se envió.';
    return;
  }
  const boton = f.querySelector('.boton');
  boton.disabled = true;
  estado.textContent = 'Enviando…';
  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: CONTENIDO.claveFormulario,
        subject: `Nuevo contacto desde el sitio: ${f.nombre.value.trim()}`,
        from_name: 'Sitio SoftPower Connections',
        replyto: f.correo.value.trim(),
        botcheck: f.botcheck.checked,
        Nombre: f.nombre.value.trim(),
        Correo: f.correo.value.trim(),
        Comentario: f.comentario.value.trim(),
      }),
    });
    const respuesta = await r.json();
    if (!r.ok || !respuesta.success) throw new Error(r.status);
    f.reset();
    estado.textContent = 'Recibimos tu mensaje. Te responderemos por correo.';
  } catch {
    estado.textContent = 'No se pudo enviar. Inténtalo de nuevo o escríbenos a comunicaciones@softpower.cl.';
  }
  boton.disabled = false;
};
}
