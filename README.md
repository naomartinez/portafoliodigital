# Portafolio Digital · UNETI

Portafolio académico estático, 100 % administrable desde un solo objeto de JavaScript.
No usa frameworks, compiladores ni dependencias de instalación: se abre con doble clic y se
publica tal cual en GitHub Pages.

- **Portada académica** con docente, institución y unidad curricular.
- **Perfil editable** (nombre, carrera, universidad, biografía, cédula, foto, enlaces y disponibilidad).
- **Cinco sesiones didácticas y una evaluación curricular** (6 elementos en total), con objetivo,
  resumen, conceptos clave, recursos y evidencia en HTML.
- **Buscador y filtros** en tiempo real entre los elementos.
- **Detalle en modal accesible** (teclado, foco atrapado, cierre con `Esc`).
- **Tema claro / oscuro persistente** con preferencia del sistema como valor inicial.
- **Diseño editorial responsivo**, con tabla comparativa que se adapta sin scroll horizontal.

---

## 1. Estructura del proyecto

```text
Portafolio/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── script.js              ← perfil, sesiones y proyectos
└── assets/
    └── img/
        ├── naomi.jpeg         ← retrato actual
        ├── profile.svg        ← retrato de ejemplo (respaldo)
        ├── computadora_1.jpg
        ├── computadora_2.jpg
        ├── computadora_3.jpg
        ├── herramientas_hardware.jpg
        ├── herramientas_software.jpg
        ├── administrador_1.jpg
        ├── administrador_2.jpg
        ├── administrador_3.jpg
        ├── placeholder.svg
        ├── favicon.svg
        └── project-1.svg … project-3.svg   ← respaldo para Proyectos
```

Todas las rutas son relativas (`./css/styles.css`, `./js/script.js`, `./assets/img/...`),
así que el sitio funciona igual en local y en `usuario.github.io`.

---

## 2. Ver el portafolio en local

**Opción rápida:** abre `index.html` con doble clic en tu navegador.

**Opción recomendada** (para probar rutas como en producción), desde la carpeta del proyecto:

```bash
# Python 3
python -m http.server 8000
```

Luego visita `http://localhost:8000`. También puedes usar la extensión *Live Server* de VS Code.

> El tema se guarda en `localStorage`. La búsqueda y los filtros son temporales: se reinician al
> recargar la página. Si tu navegador bloquea el almacenamiento al abrir archivos locales, el sitio
> sigue funcionando; simplemente no recuerda el tema elegido.

---

## 3. Editar el perfil

Abre `js/script.js` y busca `PORTFOLIO_DATA` al inicio del archivo. Modifica solo el bloque `perfil`:

```js
perfil: {
  nombre: "Tu Nombre Completo",
  titulo: "Estudiante de Ingeniería Informática",
  universidad: "UNETI",
  universidadDetalle: "Universidad Nacional Experimental de las Telecomunicaciones e Informática",
  universidadLinea: "UNETI - Universidad Nacional Experimental de las Telecomunicaciones e Informática",
  bio: "Una o dos frases sobre ti y sobre lo que encontrarás en este portafolio.",
  ubicacion: "Ciudad Guayana, Estado Bolívar",
  foto: "./assets/img/tu-foto.jpg",
  edicion: "2026",
  cedula: "27.923.889",              // se muestra como fila fija en la lista de contacto

  disponibilidad: {
    activo: true,                    // false = punto gris
    texto: "Portafolio Académico UNETI",
    estadoCorto: "En formación académica",
  },

  enlaces: [
    { etiqueta: "GitHub",  valor: "@tu-usuario",          url: "https://github.com/tu-usuario",            icono: "github" },
    { etiqueta: "LinkedIn", valor: "in/tu-usuario",        url: "https://www.linkedin.com/in/tu-usuario",   icono: "linkedin" },
    { etiqueta: "Correo",   valor: "tu-correo@ejemplo.com", url: "mailto:tu-correo@ejemplo.com",             icono: "mail" },
    { etiqueta: "WhatsApp", valor: "+58 412 000 0000",      url: "https://wa.me/584120000000",              icono: "whatsapp" },
  ],
},
```

Notas:

- La **cédula** se agrega automáticamente al final de la lista de contacto como una fila informativa
  (no es un enlace). Si no quieres mostrarla, elimina el campo `cedula`.
- El enlace con `mailto:` alimenta la lista de contacto y, si se reactiva el botón «Escribirme»,
  también su destino.
- Iconos disponibles: `github`, `linkedin`, `mail`, `whatsapp`. El ícono `id` de la cédula es interno.
- Puedes quitar enlaces del arreglo sin romper nada.

---

## 4. Portada académica

La portada es estática y vive en `index.html`, al inicio de `<main>` (sección `.cover`).
Allí puedes cambiar:

- **Docente** (ficha académica): `Felix Sumoza`.
- **Institución:** UNETI — Universidad Nacional Experimental de las Telecomunicaciones e Informática.
- **Unidad curricular:** Arquitectura del Computador — Laboratorios y Prácticas.
- **Periodo** y ciudad.
- El **perfil de soporte técnico** de la portada (nombre, rol, presentación y etiquetas).

El fondo de circuitos es un SVG decorativo (`aria-hidden="true"`), por lo que no afecta la
accesibilidad. Las animaciones se desactivan con `prefers-reduced-motion`.

---

## 5. Editar o añadir sesiones didácticas

Cada elemento es un objeto dentro de `sesiones`. Actualmente hay **6 elementos**:

| N.º | Título | Estado |
| --- | --- | --- |
| 01 | Sesión Didáctica 1 | Completa (infografías, ensayo, tablas, fotos, video, auditoría y reflexión) |
| 02 | Sesión Didáctica 2 | Completa (tabla comparativa, explicación, video y reflexión) |
| 03–05 | Sesiones Didácticas 3–5 | Pendientes de contenido |
| 06 | Evaluación Curricular | Pendiente de contenido |

La estructura mínima de una sesión es esta:

```js
{
  numero: "07",
  titulo: "Título de la nueva sesión",
  eje: "Fundamentos",              // se usa como etiqueta y filtro
  duracion: "Semana 11",
  objetivo: "Qué sabrá hacer el estudiante al terminar.",
  resumen: "Descripción práctica de lo que se trabaja en la sesión.",
  conceptos: ["Concepto A", "Concepto B", "Concepto C"],
  recursos: [
    { titulo: "Documentación de referencia", url: "https://ejemplo.com", tipo: "Documentación" },
  ],
  evidencia: "HTML del contenido que se muestra en el modal.",
},
```

- Para **añadir** un elemento, copia un objeto completo, pégalo antes del cierre `],` y cámbialo.
- Para **quitar** uno, elimina el objeto entero (incluida la coma final).
- El filtro superior se genera solo con los valores de `eje`; no hay que tocar el HTML.
- El buscador encuentra coincidencias en número, título, eje, objetivo, resumen y conceptos
  (ignora mayúsculas y tildes).

### Contenido de la evidencia

El campo `evidencia` acepta HTML y se inserta con `innerHTML`. Clases disponibles:

- `.essay-container` → texto justificado para ensayos y análisis.
- `.table-wrapper` + `.comparison-table` → tablas responsivas (se adaptan sin scroll horizontal).
- `.video-container` + `.video-link-card` → tarjeta de enlace a video (Google Drive, YouTube, etc.).
- `.reflection` → recuadro de «Reflexión de aprendizaje» al cierre de la sesión.

La **Sesión 1** incluye la infografía clásica vs. cuántica, la infografía del algoritmo de Grover,
el miniensayo, la tabla de los tres computadores, evidencias fotográficas, el video explicativo,
la jerarquía del computador, la auditoría de almacenamiento y su reflexión.
La **Sesión 2** incluye la tabla de especificaciones, la explicación de diferencias, el video de
identificación y conexión de dispositivos y su reflexión.

---

## 6. Proyectos y contacto (desactivados)

Las secciones **Proyectos** y **Contacto** están comentadas en `index.html`, al igual que el arreglo
`proyectos` en `js/script.js` y el botón «Escribirme» del hero. Se conservaron para retomarlas más
adelante.

Para reactivarlas:

1. Descomenta las secciones `<!-- ... -->` de Proyectos y Contacto en `index.html`.
2. Descomenta los enlaces del menú (`#proyectos` y `#contacto`) y el botón del hero si lo necesitas.
3. Descomenta el arreglo `proyectos` en `js/script.js` y agrega tus proyectos.

Formato de un proyecto:

```js
{
  titulo: "Nombre del proyecto",
  descripcion: "Qué problema resuelve y qué aprendiste al construirlo.",
  etiquetas: ["HTML", "CSS", "JavaScript"],
  enlace: "https://github.com/tu-usuario/tu-repo",
  imagen: "./assets/img/mi-proyecto.jpg",
  anio: "2026",
},
```

Si un proyecto todavía no tiene enlace, omite `enlace` y la tarjeta mostrará «En preparación».

---

## 7. Cambiar imágenes

1. Copia tus archivos dentro de `assets/img/`.
2. Actualiza la ruta en `PORTFOLIO_DATA` o en el HTML:

```js
foto: "./assets/img/mi-retrato.jpg",
imagen: "./assets/img/mi-proyecto.jpg",
```

Las fotos de evidencia se referencian directamente en el campo `evidencia` de cada sesión
(por ejemplo `./assets/img/computadora_1.jpg`).

Recomendaciones:

- **Retrato:** proporción vertical 4:5 (por ejemplo 720 × 900 px), formato `.jpg`, `.webp` o `.png`.
- **Proyectos:** proporción 8:5 (por ejemplo 800 × 500 px).
- Usa nombres en minúsculas y sin espacios ni tildes (`mi-proyecto-01.jpg`).
- Si una imagen falta o no carga, se muestra automáticamente `assets/img/placeholder.svg`.

Los SVG incluidos son marcadores de posición limpios; puedes borrarlos cuando pongas tus fotos.

---

## 8. Personalizar la estética

Los colores y la tipografía están centralizados en `css/styles.css`, al inicio:

```css
:root {
  --paper: #f4f2ec;      /* fondo principal */
  --ink: #14181b;        /* texto */
  --accent: #0e6b4f;     /* verde esmeralda */
  --accent-2: #1f4fd8;   /* azul cobalto */
  --font-sans: "Plus Jakarta Sans", ...;
  --font-mono: "JetBrains Mono", ...;
}

[data-theme="dark"] {
  --paper: #0e1513;
  --ink: #eceae1;
  --accent: #5fc9a0;
  /* ... */
}
```

Cambia esos valores y todo el sitio (incluido el modo oscuro) se actualiza de forma coherente.
La portada usa su propia paleta oscura local (`--cover-*`) para mantener el contraste en ambos temas.
Las fuentes se cargan desde Google Fonts; si no hay conexión, se usan las fuentes del sistema
definidas como respaldo.

---

## 9. Publicar en GitHub Pages

### Caso A — Sitio de usuario (`usuario.github.io`)

1. Crea un repositorio llamado exactamente `tu-usuario.github.io`.
2. Sube el contenido de esta carpeta a la raíz del repositorio.
3. En GitHub ve a **Settings → Pages** y elige **Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/ (root)`. Guarda.
5. En uno o dos minutos el sitio estará en `https://tu-usuario.github.io`.

### Caso B — Sitio de proyecto (`usuario.github.io/mi-portafolio`)

1. Crea un repositorio con cualquier nombre, por ejemplo `mi-portafolio`.
2. Sube el proyecto a la raíz del repositorio.
3. En **Settings → Pages**, selecciona la rama `main` y la carpeta `/ (root)`.
4. El sitio quedará en `https://tu-usuario.github.io/mi-portafolio/`.

Gracias a las rutas relativas, ambos casos funcionan sin cambiar una sola línea.

### Comandos de Git para la primera subida

```bash
git init
git add .
git commit -m "Portafolio Digital UNETI: portada, perfil y sesiones"
git branch -M main
git remote add origin https://github.com/tu-usuario/tu-repositorio.git
git push -u origin main
```

### Actualizaciones posteriores

```bash
git add .
git commit -m "Actualiza sesión 03"
git push
```

GitHub Pages vuelve a publicar automáticamente en cada `push` a la rama configurada.

---

## 10. Checklist antes de publicar

- [ ] Revisé la portada: docente, institución, unidad curricular y periodo.
- [ ] Cambié el nombre, la carrera, la universidad, la biografía y la cédula.
- [ ] Reemplacé `profile.svg` por mi retrato real (`naomi.jpeg`).
- [ ] Actualicé los enlaces de GitHub, correo y WhatsApp.
- [ ] Revisé las sesiones 1 y 2, sus videos y reflexiones.
- [ ] Completé el contenido pendiente de las sesiones 3–5 y de la evaluación curricular.
- [ ] Verifiqué que las tablas no generan scroll horizontal en el móvil.
- [ ] Revisé los proyectos y el contacto (o los dejé comentados a propósito).
- [ ] Probé el sitio en móvil y escritorio.
- [ ] Verifiqué que el tema claro/oscuro se mantiene al recargar.
- [ ] Abrí `index.html` en local y revisé la consola del navegador (sin errores).
- [ ] Confirmé que los enlaces externos abren en una pestaña nueva.

---

## 11. Accesibilidad y decisiones técnicas

- HTML semántico con landmarks, jerarquía de encabezados y enlace «Saltar al contenido».
- Modal con `role="dialog"`, `aria-modal`, foco inicial controlado, trampa de foco y cierre con `Esc`.
- Búsqueda con `aria-live` para anunciar resultados y estados vacíos claros.
- Contraste cuidado en ambos temas, foco visible y respeto por `prefers-reduced-motion`.
- Tabla comparativa con `table-layout: fixed` y ajuste tipográfico para evitar scroll horizontal.
- Gráficos de la portada y de las infografías son SVG decorativos (`aria-hidden`).
- Renderizado de datos del perfil con escapado antes de insertarse en el DOM; la evidencia se
  inserta como HTML controlado por el autor del portafolio.
- Sin dependencias de ejecución: solo HTML, CSS y JavaScript del navegador.

Hecho para la UNETI · Edición 2026.
