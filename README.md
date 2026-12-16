# Portafolio Digital · UNETI

Portafolio académico estático, 100 % administrable desde un solo objeto de JavaScript.
No usa frameworks, compiladores ni dependencias de instalación: se abre con doble clic y se
publica tal cual en GitHub Pages.

- **Perfil editable** (nombre, carrera, universidad, biografía, foto, enlaces y disponibilidad).
- **6 sesiones didácticas** con objetivo, resumen, conceptos clave, recursos y evidencia.
- **Buscador y filtros** en tiempo real entre las sesiones.
- **Detalle en modal accesible** (teclado, foco atrapado, cierre con `Esc`).
- **Tema claro / oscuro persistente** con preferencia del sistema como valor inicial.
- **Diseño editorial** responsivo, sin sombras difusas ni degradados.

---

## 1. Estructura del proyecto

```text
Portafolio/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── script.js          ← aquí se edita todo el contenido
└── assets/
    └── img/
        ├── profile.svg    ← retrato de ejemplo (reemplazable)
        ├── project-1.svg
        ├── project-2.svg
        ├── project-3.svg
        ├── placeholder.svg
        └── favicon.svg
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

> El tema y los filtros usan `localStorage`. Si tu navegador bloquea el almacenamiento al abrir
> archivos locales, el sitio sigue funcionando; simplemente no recuerda tus preferencias.

---

## 3. Editar tu perfil

Abre `js/script.js` y busca `PORTFOLIO_DATA` al inicio del archivo. Modifica solo el bloque `perfil`:

```js
perfil: {
  nombre: "Tu Nombre Completo",
  titulo: "Estudiante de Ingeniería Informática",
  universidad: "UNETI",
  universidadDetalle: "Universidad Nacional Experimental de las Telecomunicaciones e Informática",
  bio: "Una o dos frases sobre ti y sobre lo que encontrarás en este portafolio.",
  ubicacion: "Caracas, Venezuela",
  foto: "./assets/img/tu-foto.jpg",
  edicion: "2026",

  disponibilidad: {
    activo: true,                    // false = punto gris
    texto: "Disponible para prácticas profesionales",
    estadoCorto: "Abierto a colaborar",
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

- El primer enlace con `mailto:` se usa automáticamente en los botones «Escribirme» y en la sección de contacto.
- Iconos disponibles: `github`, `linkedin`, `mail`, `whatsapp`.
- Puedes quitar enlaces del arreglo sin romper nada.

---

## 4. Editar o añadir sesiones didácticas

Cada sesión es un objeto dentro de `sesiones`. La estructura mínima es esta:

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
  evidencia: "Entregable o evidencia concreta de aprendizaje.",
},
```

- Para **añadir** una sesión, copia un objeto completo, pégalo antes del cierre `],` y cámbialo.
- Para **quitar** una, elimina el objeto entero (incluida la coma final).
- El filtro superior se genera solo con los valores de `eje`; no hay que tocar el HTML.
- El buscador encuentra coincidencias en número, título, eje, objetivo, resumen y conceptos
  (ignora mayúsculas y tildes).

---

## 5. Editar proyectos y evidencias

El arreglo `proyectos` es opcional. Si lo dejas vacío (`proyectos: []`), la sección muestra un aviso
discreto en lugar de tarjetas.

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

## 6. Cambiar imágenes

1. Copia tus archivos dentro de `assets/img/`.
2. Actualiza la ruta en `PORTFOLIO_DATA`:

```js
foto: "./assets/img/mi-retrato.jpg",
imagen: "./assets/img/mi-proyecto.jpg",
```

Recomendaciones:

- **Retrato:** proporción vertical 4:5 (por ejemplo 720 × 900 px), formato `.jpg`, `.webp` o `.png`.
- **Proyectos:** proporción 8:5 (por ejemplo 800 × 500 px).
- Usa nombres en minúsculas y sin espacios ni tildes (`mi-proyecto-01.jpg`).
- Si una imagen falta o no carga, se muestra automáticamente `assets/img/placeholder.svg`.

Los SVG incluidos son marcadores de posición limpios; puedes borrarlos cuando pongas tus fotos.

---

## 7. Personalizar la estética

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
Las fuentes se cargan desde Google Fonts; si no hay conexión, se usan las fuentes del sistema
definidas como respaldo.

---

## 8. Publicar en GitHub Pages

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
git commit -m "Hito 1: Portafolio Digital Administrable con 6 Sesiones Didacticas"
git branch -M main
git remote add origin https://github.com/tu-usuario/tu-repositorio.git
git push -u origin main
```

### Actualizaciones posteriores

```bash
git add .
git commit -m "Actualiza perfil y sesión 03"
git push
```

GitHub Pages vuelve a publicar automáticamente en cada `push` a la rama configurada.

---

## 9. Checklist antes de publicar

- [ ] Cambié el nombre, la carrera, la universidad y la biografía.
- [ ] Reemplacé `profile.svg` por mi retrato real.
- [ ] Actualicé los enlaces de GitHub, LinkedIn, correo y WhatsApp.
- [ ] Revisé las seis sesiones y sus recursos.
- [ ] Sustituí las imágenes de los proyectos.
- [ ] Probé el sitio en móvil y escritorio.
- [ ] Verifiqué que el tema claro/oscuro se mantiene al recargar.
- [ ] Abrí `index.html` en local y revisé la consola del navegador (sin errores).
- [ ] Confirmé que los enlaces externos abren en una pestaña nueva.

---

## 10. Accesibilidad y decisiones técnicas

- HTML semántico con landmarks, jerarquía de encabezados y enlace «Saltar al contenido».
- Modal con `role="dialog"`, `aria-modal`, foco inicial controlado, trampa de foco y cierre con `Esc`.
- Búsqueda con `aria-live` para anunciar resultados y estados vacíos claros.
- Contraste cuidado en ambos temas, foco visible y respeto por `prefers-reduced-motion`.
- Renderizado con datos escapados antes de insertarse en el DOM.
- Sin dependencias de ejecución: solo HTML, CSS y JavaScript del navegador.

Hecho para la UNETI · Edición 2026.
