# Sitio de SoftPower Connections

HTML, CSS y JavaScript simples, sin instalación. Se abre con `index.html`.

- `contenido.js`: banners, fotos de Consultoría Estratégica, speakers y clave del formulario.
- `index.html`: textos de la portada y de las 3 páginas (`#voces-globales`, `#narrativa-y-talleres`, `#consultoria-estrategica`).
- `estilos.css` y `sitio.js`: diseño y funcionamiento. Títulos y cifras en Clash Display, textos en General Sans.

## Vercel
Importar el repositorio con Framework Preset "Other", sin comando de build ni carpeta de salida.
Cada cambio en `main` actualiza el sitio. Cada rama tiene su propio enlace de prueba.

`vercel.json` pide a los buscadores que no muestren el sitio mientras está en trabajo. Hay que borrarlo al publicar la versión final.

## Pendiente
- Clave de Web3Forms (`claveFormulario` en `contenido.js`): se crea en web3forms.com con el correo que recibirá los mensajes. Hasta entonces el formulario no envía nada.
- Los textos de portada y consultoría son propuestas. Biografías y cifras vienen de los PDF de SoftPower.
