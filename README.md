# Barbería 4’28 · Citas

Página de citas en español para Barbería 4’28, en Querétaro. El cliente elige
servicio, fecha y hora, escribe su nombre y revisa la solicitud. **Abrir WhatsApp**
prellena el mensaje dirigido a la barbería; el cliente debe tocar **Enviar**.
El barbero responde para confirmar o proponer otro horario.

Los horarios sugeridos se calculan con la hora de Querétaro y el horario de
apertura; no representan disponibilidad en tiempo real. La página no bloquea
turnos, no guarda citas ni datos personales, y no envía mensajes en segundo
plano. La conversación de WhatsApp es el registro de la solicitud.

## Desarrollo local

Requiere Node.js 24 o superior.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 43628
```

Abre `http://127.0.0.1:43628`.

```sh
npm test
npm run lint
npm run build
```

## Configuración

`booking.ts` concentra el WhatsApp del negocio (número público de su ficha, con
prefijo `52` y sin `+`), dirección, enlace a Maps, horario y servicios. Las
duraciones son orientativas. No se requieren credenciales.

La [ficha de Google Maps](https://maps.app.goo.gl/cNncRNtJM67WYAnA8) identifica
el negocio. `reviews.ts` guarda la calificación pública y las opiniones que
Google Maps muestra sin iniciar sesión. El enlace **Ver las 96 opiniones** abre
esa ficha; no se consulta Google en cada visita. La
[ficha pública](https://exa.ai/library/place/h6y9s26fyn6) y
[Cylex](https://www.cylex.mx/quer%c3%a9taro-quer%c3%a9taro/barberia+428+queretaro-12396215.html)
coinciden en el teléfono y horario utilizados.

La foto de portada es [una imagen ilustrativa de Unsplash](https://images.unsplash.com/photo-1503951914875-452162b0f3f1),
no una foto del local; se usa bajo la [licencia de Unsplash](https://unsplash.com/license).

### Logo y galería

El encabezado y el icono de pestaña usan el sello de la imagen original de la
barbería (`public/logo-barberia.webp` y `app/icon.png`).

La presentación de fotos usa `public/galeria/<nombre>.webp` (768 × 1024) y una
miniatura con el mismo nombre en `public/galeria/miniaturas/` (240 × 320). Para
agregar, quitar o reordenar fotos, edita `photos` en `app/brand-media.ts`: cada
una lleva `file` (el nombre sin extensión), un título y un texto alternativo.

Para incrustar publicaciones públicas de Instagram, registra `kind` (`p` o
`reel`), el código de la publicación (`shortcode`) y el título en `posts` de
`app/brand-media.ts`. Instagram sirve cada publicación en un iframe con carga
diferida. El enlace directo siempre está disponible, incluso si Instagram no
carga la publicación en la página. El formulario de citas no depende de Instagram.
