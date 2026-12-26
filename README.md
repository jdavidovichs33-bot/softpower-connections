# Sitio de SoftPower Connections

HTML, CSS y JavaScript simples, sin instalación. Se abre con `index.html`.

- `contenido.js`: banners, fotos de Consultoría Estratégica, speakers y destino del formulario.
- `index.html`: textos de la portada y de las 3 páginas (`#voces-globales`, `#narrativa-y-talleres`, `#consultoria-estrategica`).
- `estilos.css` y `sitio.js`: diseño y funcionamiento. Títulos y cifras en Clash Display, textos en General Sans.

## Vercel
Importar el repositorio con Framework Preset "Other", sin comando de build ni carpeta de salida.
Cada cambio en `main` actualiza el sitio. Cada rama tiene su propio enlace de prueba.

`vercel.json` pide a los buscadores que no muestren el sitio mientras está en trabajo. Hay que borrarlo al publicar la versión final.

## Pendiente
- Correo que recibirá el formulario (`destinoFormulario`, necesita un servicio de formularios). Hoy el formulario no envía nada.
- Confirmar "4 presidentes": en LinkedIn Jennyfer dice 7.
- Los textos de portada y consultoría y las frases bajo las fotos son propuestas. Biografías y cifras vienen de los PDF de SoftPower.
