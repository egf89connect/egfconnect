# egfconnect · Página web

**Conectamos tu negocio local con el mundo digital.**

Esta es la página web de egfconnect: rápida, moderna y sin complicaciones técnicas.
Está hecha con archivos sencillos (HTML, CSS y JavaScript), **no necesita instalar
nada** y funciona tal cual, simplemente abriendo un archivo o subiéndola a tu hosting.

---

## 1. Cómo ver la web en tu ordenador

Haz **doble clic** en el archivo **`index.html`**. Se abrirá en tu navegador
(Chrome, Edge, Firefox...). No hace falta nada más.

> Las imágenes de ejemplo de la galería se descargan de internet, así que para verlas
> necesitas conexión. Cuando pongas tus propias imágenes (ver más abajo), ya no
> dependerá de internet.

---

## 2. Cómo subir la web a Hostinger (publicarla)

1. Entra en tu panel de **Hostinger** → **Administrador de archivos**.
2. Abre la carpeta **`public_html`**.
3. **Arrastra dentro TODO el contenido de esta carpeta** (el archivo `index.html`
   y las carpetas `assets`, `css`, `js` y `lib`).
4. ¡Listo! Tu web ya está publicada.

> Importante: sube los archivos **sueltos**, no la carpeta comprimida en `.zip`.
> Si subes un `.zip`, descomprímelo después dentro de `public_html`.

---

## 3. Cómo cambiar los textos, el teléfono o las imágenes

**Todo lo que puedes editar está en UN SOLO archivo:**

```
lib/manifest.js
```

### Para abrirlo:
1. Ve a la carpeta `lib`.
2. Haz **clic derecho** sobre `manifest.js` → **Abrir con** → **Bloc de notas**.
3. Cambia el texto que hay **entre comillas** `" ... "`.
4. Guarda (**Archivo → Guardar**) y recarga la web en el navegador (tecla **F5**).

### ⚠️ Reglas de oro (muy importante)
- Cambia **solo el texto que está entre comillas**.
- **No borres** las comillas `"`, ni las comas `,`, ni los corchetes `[ ]`.
- Si algo deja de funcionar, casi seguro que se ha borrado una coma o una comilla.
  Vuelve a la línea que cambiaste y revísala. (Consejo: guarda una copia del archivo
  antes de tocarlo, por si acaso.)

---

## 4. Ejemplos prácticos

### a) Cambiar el teléfono / WhatsApp
Dentro de `manifest.js`, busca el bloque `contacto:` y cambia estas líneas:

```js
telefonoWhatsapp: "34600000000",        // tu número con prefijo 34, SIN espacios
telefonoVisible: "+34 600 00 00 00",    // cómo quieres que se lea en la web
email: "egf89connect@gmail.com",        // tu correo
```

### b) Cambiar el texto o el precio de una tarjeta de servicio
Busca el bloque `servicios:` (hay 5 tarjetas: Diseño Web, Branding, Google Maps,
Mantenimiento y Soporte, y Sistema de Citas Previas). Por ejemplo, la primera:

```js
{
  indice: "01",
  titulo: "Diseño Web Profesional",            // <- cambia el título
  subtitulo: "Desarrollo estático a medida",   // <- cambia el subtítulo
  descripcion: "Páginas web modernas...",      // <- cambia la descripción
  puntos: ["Adaptable a móvil y tablet", "Carga ultrarrápida", "Diseño a tu medida"],
  precio: "Presupuesto a medida",              // <- aquí va el precio que se muestra
  modalidad: "Pago único",                     // <- "Pago único" o "Cuota mensual"
  acento: "#00A8E8",                           // color (déjalo o cámbialo)
  icono: "web"                                 // <- ESTO NO SE TOCA
}
```

> **Precios:** ahora pone `"Presupuesto a medida"`. Cuando quieras mostrar cifras,
> cambia ese texto, por ejemplo: `precio: "Desde 490 €"` o `precio: "29 €/mes"`.
>
> **Modalidad:** escribe `"Pago único"` (servicios que se pagan una vez) o
> `"Cuota mensual"` (servicios con cuota, como Mantenimiento o Citas).
>
> **Icono:** está enlazado con el dibujo animado. Valores válidos: `"web"`,
> `"branding"`, `"maps"`, `"soporte"` y `"citas"`. **No lo cambies** salvo que quieras
> intercambiar el dibujo.

### b.2) El "Pack Todo en Uno"
Justo debajo de `servicios:` está el bloque `pack:`. Ahí puedes cambiar el título,
la descripción, la lista de lo que incluye (`incluye:`), el precio (`precio:`) y el
texto del botón (`cta:`). Funciona igual que las tarjetas: solo cambia lo que hay
entre comillas.

### b.3) Editar las preguntas frecuentes (FAQ)
En `manifest.js` busca el bloque `faq:`. Cada pregunta es un bloque así:

```js
{ pregunta: "¿Cuánto cuesta una página web?", respuesta: "Cada negocio es distinto..." },
```

Cambia el texto entre comillas para editar. Para **añadir** una pregunta, copia un
bloque entero, pégalo en la lista y sepáralo con una coma. Para **quitarla**, borra
el bloque completo (incluida su coma).

### c) Cambiar una imagen de la galería (portafolio)
1. Copia tu foto dentro de la carpeta **`assets/img/`**
   (por ejemplo: `assets/img/mi-trabajo.jpg`).
2. En `manifest.js`, busca el bloque `portafolio:` y sustituye la dirección larga
   `"https://images.unsplash.com/..."` por la tuya:

```js
{ img: "assets/img/mi-trabajo.jpg", titulo: "Web de mi cliente" },
```

3. Cambia también el `titulo` para describir el trabajo. Guarda y recarga (F5).

> Recomendación: usa imágenes en formato `.jpg` o `.webp`, horizontales y de unos
> 900 px de ancho, para que la web cargue rápido.

---

## 5. Cambiar el logotipo

Los logotipos están en `assets/img/`:

- `logo-egfconnect-sin-fondo.png` → el que se ve **arriba a la izquierda** y en el pie.
- `logo-egfconnect.png` → versión con fondo (se usa al compartir en redes sociales).

Para cambiarlos, sustituye esos archivos por los nuevos **manteniendo el mismo nombre**.

---

## 5.b SEO local: cómo aparecer en Google

La web ya viene con toda la **base técnica de SEO** preparada para que Google
entienda tu negocio: datos estructurados (ficha de empresa, FAQ), etiquetas
optimizadas, `sitemap.xml` y `robots.txt`.

### Lo que debes rellenar (en `lib/manifest.js`, bloque `seo:`)
1. **`dominio`** → la dirección real de tu web cuando la publiques (con `https://`).
2. **`metaTitulo` y `metaDescripcion`** → lo que aparece en Google. **Incluye tu
   ciudad** para SEO local (ej.: *"Diseño Web y Branding en Valencia"*).
3. **`zonaServicio`** → tu ciudad o zona (ej.: *"Valencia"*, *"Comunidad Valenciana"*).
4. **`telefono`** → tu teléfono real.
5. **`direccion`** y campos siguientes → **solo si tienes local físico**. Si trabajas
   online o a domicilio, déjalos vacíos (`""`).
6. **`redes`** → enlaces a tus redes sociales.

> Tras cambiar el dominio, abre también `robots.txt` y `sitemap.xml` (con el Bloc de
> notas) y sustituye `www.egfconnect.es` por tu dominio real.

### ⚠️ La verdad sobre "salir en la primera página"
La web pone la **base**, pero el puesto en Google depende sobre todo de cosas que
están **fuera de la web** y que requieren tiempo:

1. **Crea tu ficha de Google Business Profile** (gratis) en
   <https://business.google.com> con el mismo nombre, teléfono y zona que la web.
   *Esto es lo más importante para el SEO local.*
2. **Consigue reseñas reales** de clientes: es lo que más sube tu posición en el mapa.
3. **Mantén los datos coherentes** (nombre, teléfono, dirección) en web, Google y redes.
4. **Da de alta la web en Google Search Console** (<https://search.google.com/search-console>)
   y envía el `sitemap.xml`.
5. **Ten paciencia**: posicionar bien suele llevar de semanas a meses. Nadie serio
   garantiza la primera página de un día para otro.

## 6. Estructura de archivos (para que sepas qué es cada cosa)

```
index.html              → La página (no suele tocarse)
README.md               → Este manual
robots.txt              → Permisos para Google (cambia el dominio al publicar)
sitemap.xml             → Mapa del sitio para Google (cambia el dominio al publicar)
css/
  styles.css            → El diseño y los colores (avanzado)
js/
  main.js               → El funcionamiento/animaciones (avanzado, no tocar)
lib/
  manifest.js           → 👈 AQUÍ editas textos, contacto e imágenes
  gsap.min.js           → Librería de animaciones (no tocar)
  ScrollTrigger.min.js  → Librería de animaciones (no tocar)
assets/
  img/                  → Logos e imágenes
  credits.json          → Créditos de las imágenes de ejemplo
```

---

## 7. Preguntas frecuentes

**¿Necesito saber programar?**
No. Para el día a día solo abres `lib/manifest.js` con el Bloc de notas.

**He tocado algo y la web se ve mal / en blanco.**
Seguramente falta una coma o una comilla en `manifest.js`. Deshaz tu último cambio
(o restaura la copia de seguridad) y vuelve a probar.

**¿Las imágenes de ejemplo tienen derechos de autor?**
No. Son fotos libres de **Unsplash** (uso gratuito). Los créditos están en
`assets/credits.json`. Cuando las sustituyas por las tuyas, puedes borrar ese archivo.

**¿El formulario envía correos solo?**
Al pulsar *Enviar solicitud* se abre el programa de correo del visitante con todos
los datos ya escritos, listo para enviártelos a tu email. Es la forma más sencilla y
sin servidores. Si en el futuro quieres recibirlos automáticamente, se puede conectar
a un servicio de formularios.

---

© egfconnect · Diseño Web & Branding Digital
