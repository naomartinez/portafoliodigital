/* ==========================================================================
   PORTAFOLIO DIGITAL — LÓGICA E INTERACCIÓN
   --------------------------------------------------------------------------
   Todo el contenido editable vive en PORTFOLIO_DATA (sección 1).
   El resto del archivo solo lee esos datos, construye el HTML y gestiona
   búsqueda, filtros, modal y tema claro/oscuro. No hace falta tocar el HTML
   para actualizar el perfil, las sesiones o los proyectos.
   ========================================================================== */

/* ==========================================================================
   1. PORTFOLIO_DATA — ÚNICA FUENTE DE CONTENIDO
   --------------------------------------------------------------------------
   Edita solo los textos entre comillas. Respeta las comas y los corchetes.
   - perfil:    tus datos, foto y enlaces.
   - sesiones:  las 6 tarjetas didácticas. Puedes añadir o quitar objetos.
   - proyectos: evidencias destacadas. Déjalo como [] para ocultar la sección.
   ========================================================================== */

const PORTFOLIO_DATA = {
  perfil: {
    nombre: "Naomi Sarai Martinez Vasquez", // ← Escribe aquí tu nombre y apellidos.
    titulo: "Estudiante de Ingenieria Informatica", // ← Tu carrera o título.
    universidad: "UNETI", // ← Siglas de tu universidad.
    universidadDetalle: "Universidad Nacional Experimental de las Telecomunicaciones e Informática",
    universidadLinea: "UNETI - Universidad Nacional Experimental de las Telecomunicaciones e Informática",
    bio: "Construyo interfaces claras, accesibles y rápidas, y documento cada decisión. Este portafolio reúne cinco sesiones de mi recorrido por el desarrollo web y la evaluación curricular: del HTML semántico al despliegue en GitHub Pages.",
    ubicacion: "Ciudad Guayana, Estado Bolívar",
    foto: "./assets/img/naomi.jpeg", // ← Cambia por ./assets/img/tu-foto.jpg
    edicion: "2026",
    cedula: "27.923.889", // ← Cédula de identidad

    // Estado que aparece bajo el nombre y en el punto verde del inicio.
    disponibilidad: {
      activo: true, // true = punto verde · false = punto gris
      texto: "Portafolio Académico UNETI",
      estadoCorto: "En formación académica",
    },

    // Enlaces de contacto. icono: "github" | "linkedin" | "mail" | "whatsapp".
    enlaces: [
      {
        etiqueta: "GitHub",
        valor: "@naomartinez",
        url: "https://github.com/naomartinez",
        icono: "github",
      },
      {
        etiqueta: "Correo",
        valor: "naomartinez2025@gmail.com",
        url: "mailto:naomartinez2025@gmail.com",
        icono: "mail",
      },
      {
        etiqueta: "WhatsApp",
        valor: "+58 424 909 8857",
        url: "https://wa.me/584249098857",
        icono: "whatsapp",
      },
    ],
  },

  // ------------------------------------------------------------------------
  // SESIONES DIDÁCTICAS (01 a 06)
  // Campos: numero, titulo, eje, duracion, objetivo, resumen, conceptos[],
  // recursos[{ titulo, url, tipo }], evidencia.
  // ------------------------------------------------------------------------
  // Las sesiones son contenedores editables. La sesión 1 está preparada para
  // comenzar a cargar la información de la universidad; las sesiones 2 a 6
  // esperan sus datos conservando el formato interactivo.
  sesiones: [
    {
      numero: "01",
      titulo: "Sesión Didáctica 1",
      eje: "Universidad",
      duracion: "2 horas",
      objetivo: "Analizar, comparar y documentar las especificaciones técnicas de equipos de cómputo y procesadores.",
      resumen:
        "Sesión dedicada al estudio comparativo de arquitecturas de CPU, zócalos, memoria y almacenamiento de equipos informáticos utilizados en el entorno académico y de trabajo.",
      conceptos: ["CPU", "Zócalo", "Arquitectura", "Hardware", "Almacenamiento"],
      recursos: [
        {
          titulo: "Especificaciones Intel Core",
          url: "https://ark.intel.com",
          tipo: "Enlace externo",
        }
      ],
      evidencia: `
        <h3 class="modal__label">Infografía · Análisis comparativo: computadoras actuales vs. computadores cuánticos</h3>
        <!-- Organizador gráfico comparativo por ejes de análisis -->
        <div class="table-wrapper">
          <table class="comparison-table comparison-table--infographic">
            <thead>
              <tr>
                <th>Eje de análisis</th>
                <th>Computadoras actuales (clásicas)</th>
                <th>Computadores cuánticos</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Unidad de información</td>
                <td>Bit (0 o 1 definido).</td>
                <td>Qubit (bit cuántico): combinación lineal de 0 y 1 en superposición hasta su medición.</td>
              </tr>
              <tr>
                <td>Arquitectura</td>
                <td>Basada en lógica booleana y semiconductores de silicio; registros y buses tradicionales.</td>
                <td>Circuitos cuánticos, puertas cuánticas unitarias, control criogénico y coordinación con un controlador clásico.</td>
              </tr>
              <tr>
                <td>Almacenamiento</td>
                <td>Memoria volátil (RAM) y no volátil (SSD, HDD, flash) persistente y escalable.</td>
                <td>Estados cuánticos transitorios (limitados por el tiempo de coherencia); la memoria cuántica persistente o qRAM sigue en investigación.</td>
              </tr>
              <tr>
                <td>Dispositivos y entorno</td>
                <td>Escritorios, portátiles, servidores y móviles a temperatura ambiente sin blindaje extremo.</td>
                <td>Sistemas especializados en laboratorios o nube, con criostatos cercanos al cero absoluto y aislamiento de vibraciones/ruido.</td>
              </tr>
              <tr>
                <td>Programación</td>
                <td>Lenguajes imperativos, funcionales y orientados a objetos; lógica determinista y algoritmos secuenciales.</td>
                <td>Lenguajes y SDK cuánticos (como <code>Qiskit</code> o <code>Cirq</code>) basados en puertas cuánticas, fases, interferencia y probabilidad de medición.</td>
              </tr>
              <tr>
                <td>Funcionamiento</td>
                <td>Conmutación de señales eléctricas en transistores para ejecutar instrucciones paso a paso.</td>
                <td>Manipulación de estados cuánticos mediante superposición, entrelazamiento e interferencia constructiva/destructiva antes de medir.</td>
              </tr>
              <tr>
                <td>Modelos y escalas</td>
                <td>Microprocesadores comerciales y supercomputadoras de alto rendimiento (HPC).</td>
                <td>Procesadores cuánticos de iones atrapados, circuitos superconductores, fotónicos o átomos neutros, accedidos en su mayoría vía nube.</td>
              </tr>
              <tr>
                <td>Ventajas</td>
                <td>Alta fiabilidad, bajo costo unitario, versatilidad total y madurez de software/hardware.</td>
                <td>Aceleración algorítmica en factorización, búsqueda no estructurada, química cuántica y optimización combinatoria.</td>
              </tr>
              <tr>
                <td>Desventajas</td>
                <td>Limitaciones exponenciales al simular sistemas cuánticos complejos o ciertos problemas combinatorios.</td>
                <td>Sensibilidad al ruido y decoherencia, altas tasas de error físico, alto costo de corrección de errores y uso restringido a tareas específicas.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style="margin-top: 1rem;">La primera infografía organiza, eje por eje, las diferencias entre la computación clásica y la cuántica. La siguiente desglosa el algoritmo de Grover como ejemplo concreto del potencial cuántico. Después se presenta un ensayo reflexivo sobre la evolución del hardware y el futuro de la ingeniería informática, seguido de la tabla comparativa detallada de los equipos evaluados:</p>

        <h3 class="modal__label" style="margin-top: 1.75rem;">Infografía técnica: algoritmo de Grover — Origin Quantum</h3>
        <div class="grover">
          <p class="grover__objective">
            <strong>Objetivo:</strong> localizar un estado objetivo en <em>N</em> posibilidades no ordenadas con aceleración cuadrática <code>O(√N)</code>.
          </p>

          <ol class="grover__steps">
            <li><strong>Inicialización y superposición:</strong> se preparan los qubits en un estado base y se aplica una superposición uniforme sobre los <em>N</em> estados posibles, asignando amplitudes iguales.</li>
            <li><strong>Oráculo cuántico (<em>O</em>):</strong> identifica el candidato correcto e invierte su fase (signo) sin revelar directamente el valor al medirlo de inmediato.</li>
            <li><strong>Difusión (inversión sobre la media):</strong> refleja las amplitudes respecto al promedio, amplificando la probabilidad del estado marcado y reduciendo la de los demás mediante interferencia.</li>
            <li><strong>Repetición iterativa (≈ (π/4)√N veces):</strong> se repiten los pasos de oráculo y difusión para maximizar la amplitud del objetivo antes de que el ruido degrade el estado.</li>
            <li><strong>Medición final:</strong> colapsa el estado cuántico a una salida clásica con alta probabilidad de corresponder al elemento buscado.</li>
          </ol>

          <p class="modal__label" style="margin-top: 1.35rem;">Aplicación práctica y comparación de pasos</p>
          <p class="grover__note"><strong>Aplicación práctica:</strong> sirve como subrutina de búsqueda y optimización en bases de datos no estructuradas, verificación de soluciones en problemas combinatorios, criptoanálisis genérico (como acelerar búsquedas de claves simétricas) y aceleración de rutinas de machine learning o minería de datos. En la práctica real, su ventaja depende de codificar el problema eficientemente y contar con suficiente coherencia y corrección de errores.</p>

          <div class="table-wrapper">
            <table class="comparison-table comparison-table--figures">
              <thead>
                <tr>
                  <th>Tamaño del espacio (N)</th>
                  <th>Comprobaciones clásicas promedio (N/2)</th>
                  <th>Pasos aproximados con Grover (√N)</th>
                  <th>Reducción relativa</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>10.000</td>
                  <td>5.000</td>
                  <td>100</td>
                  <td>50×</td>
                </tr>
                <tr>
                  <td>1.000.000</td>
                  <td>500.000</td>
                  <td>1.000</td>
                  <td>500×</td>
                </tr>
                <tr>
                  <td>1.000.000.000</td>
                  <td>500.000.000</td>
                  <td>~31.623</td>
                  <td>~15.811×</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="grover__source">Fuentes: Origin Quantum · Mlearning Lab.</p>
        </div>
        
        <!-- Miniensayo: Del bit al cúbit y la neurona artificial -->
        <div class="essay-container">
          <h3 class="essay-title">Del bit al cúbit y la neurona artificial: Reinventando la Ingeniería en Informática frente a la revolución del hardware</h3>
          <p>La Ingeniería en Informática atraviesa un punto de inflexión histórico impulsado por la transformación profunda de la arquitectura del computador. Durante más de medio siglo, la industria operó bajo el paradigma de propósito general, confiando en que el aumento constante en la frecuencia de reloj y la densidad de transistores compensaría cualquier ineficiencia del software. Hoy, ante los límites termodinámicos del silicio y las exigencias colosales de la inteligencia artificial y el análisis masivo de datos, ese modelo ha llegado a su fin, dando paso a una era definida por la especialización extrema y la computación heterogénea.</p>
          <p>El surgimiento de aceleradores dedicados, el procesamiento en memoria (Processing-in-Memory) para eliminar el costo energético de mover datos, y la consolidación de ecosistemas abiertos como RISC-V están redefiniendo lo que significa diseñar un sistema informático. Más allá del silicio convencional, la computación neuromórfica propone imitar las sinapsis biológicas para procesar información con un consumo energético mínimo, mientras que la computación cuántica introduce una lógica no determinista capaz de transformar la criptografía, la simulación molecular y la optimización compleja. Estas innovaciones rompen la frontera tradicional entre quien diseña el circuito y quien programa la aplicación.</p>
          <p>Bajo una mirada crítica, esta evolución tecnológica exige una autocrítica urgente en la formación del ingeniero en informática. Continuar enseñando y desarrollando software como si los recursos de cómputo fueran infinitos y homogéneos resulta insostenible tanto técnica como ambientalmente. La verdadera competencia del futuro profesional radicará en su capacidad para realizar un codiseño consciente entre hardware y software, comprendiendo cómo cada instrucción impacta en el consumo energético, la latencia y la escalabilidad del sistema, sin perder de vista la soberanía tecnológica frente a oligopolios de infraestructura.</p>
          <p>En definitiva, el futuro de la Ingeniería en Informática pertenece a quienes logren tender puentes entre la abstracción algorítmica y la realidad física de las nuevas arquitecturas. Entender cómo operan los procesadores emergentes —desde un microcontrolador RISC-V hasta un procesador cuántico— será indispensable para construir soluciones eficientes, éticas y verdaderamente innovadoras en la próxima década.</p>
        </div>

        <h3 class="modal__label" style="margin-top: 1.5rem;">Cuadro Comparativo Referente a Características Técnicas de cada Computador</h3>
        <!-- Tabla Comparativa de Procesadores y Equipos -->
        <div class="table-wrapper">
          <table class="comparison-table">
            <thead>
              <tr>
                <th>Equipo</th>
                <th>Marca y Modelo (Equipo / CPU)</th>
                <th>Generación y Arquitectura</th>
                <th>Tipo de Zócalo</th>
                <th>Características Técnicas del Procesador</th>
                <th>Otras Características del Equipo</th>
                <th>Recomendaciones de Uso</th>
                <th>Recomendaciones de Cuidado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Computador 1</strong></td>
                <td>
                  <strong>Equipo:</strong> HP EliteDesk 800 G2 SFF (<code>Trabajo</code>)<br>
                  <strong>CPU:</strong> Intel® Core™ i5-6500
                </td>
                <td>6.ª Generación (<em>Skylake</em>, 14 nm)</td>
                <td><span class="socket-badge">LGA 1151</span> (FCLGA1151)</td>
                <td>4 núcleos / 4 hilos; 3.20 GHz base (hasta 3.60 GHz Turbo); 6 MB Intel Smart Cache; TDP 65 W; soporte DDR4/DDR3L</td>
                <td>8,00 GB RAM (2133 MHz); GPU NVIDIA GeForce GT 520 (2 GB) + Intel HD Graphics 530; 704 GB almacenamiento; Windows 11 Pro (64 bits, 24H2)</td>
                <td>Ofimática avanzada, navegación multitarea, programación básica, virtualización ligera y uso académico fluido.</td>
                <td>Mantener despejadas las rejillas de ventilación del chasis compacto (SFF), limpiar polvo interno y conectar a un regulador o UPS.</td>
              </tr>
              <tr>
                <td><strong>Computador 2</strong></td>
                <td>
                  <strong>Equipo:</strong> Dell OptiPlex 7020 (<code>DESKTOP-TNG9RO9</code>)<br>
                  <strong>CPU:</strong> Intel® Core™ i5-4590
                </td>
                <td>4.ª Generación (<em>Haswell</em>, 22 nm)</td>
                <td><span class="socket-badge">LGA 1150</span> (FCLGA1150)</td>
                <td>4 núcleos / 4 hilos; 3.30 GHz base (hasta 3.70 GHz Turbo); 6 MB Intel Smart Cache; TDP 84 W; soporte DDR3</td>
                <td>16,00 GB RAM DDR3; GPU NVIDIA GeForce GT 1030 (4 GB) + Intel HD Graphics 4600; 112 GB SSD (<code>addlink</code>) + 466 GB HDD (<code>ST500DM002</code>); SO 64 bits</td>
                <td>Multitarea exigente, ofimática, edición ligera y software técnico aprovechando los 16 GB de RAM y el SSD; mantener el SO en el SSD.</td>
                <td>Limpiar periódicamente el polvo del disipador y ventiladores (TDP de 84 W), evitar golpes al disco mecánico (HDD) y respaldar datos.</td>
              </tr>
              <tr>
                <td><strong>Computador 3</strong></td>
                <td>
                  <strong>Equipo:</strong> Genérico / No visible (<code>DESKTOP-3CGS3C6</code>)<br>
                  <strong>CPU:</strong> Intel® Core™ i5-2400
                </td>
                <td>2.ª Generación (<em>Sandy Bridge</em>, 32 nm)</td>
                <td><span class="socket-badge">LGA 1155</span> (FCLGA1155)</td>
                <td>4 núcleos / 4 hilos; 3.10 GHz base (hasta 3.40 GHz Turbo); 6 MB Intel Smart Cache; TDP 95 W; soporte DDR3</td>
                <td>8,00 GB RAM; SO de 64 bits (x64); Windows 10 Pro 22H2 (entorno <em>WinterOS: Rev11</em>); monitor con daño visible en pantalla</td>
                <td>Tareas básicas de oficina, consultas web, redacción de documentos y prácticas ligeras o sistemas optimizados.</td>
                <td>Realizar mantenimiento preventivo y cambio de pasta térmica (mayor consumo térmico, TDP 95 W), evitar presión en el monitor y respaldar archivos.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="modal__label" style="margin-top: 1.5rem;">Evidencias fotográficas frente a cada equipo</h3>
        <div class="evidence-photos-grid">
          <figure class="evidence-photo-card">
            <div class="evidence-photo-frame">
              <img id="evidencia-pc-1" src="./assets/img/computadora_1.jpg" alt="Naomi frente a la Computadora 1" loading="lazy">
            </div>
            <figcaption>Computadora 1</figcaption>
          </figure>
          <figure class="evidence-photo-card">
            <div class="evidence-photo-frame">
              <img id="evidencia-pc-2" src="./assets/img/computadora_2.jpg" alt="Naomi frente a la Computadora 2" loading="lazy">
            </div>
            <figcaption>Computadora 2</figcaption>
          </figure>
          <figure class="evidence-photo-card">
            <div class="evidence-photo-frame">
              <img id="evidencia-pc-3" src="./assets/img/computadora_3.jpg" alt="Naomi frente a la Computadora 3" loading="lazy">
            </div>
            <figcaption>Computadora 3</figcaption>
          </figure>
        </div>

        <h3 class="modal__label" style="margin-top: 1.5rem;">Herramientas de Mantenimiento y Diagnóstico</h3>
        <div class="evidence-photos-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
          <figure class="evidence-photo-card">
            <div class="evidence-photo-frame evidence-photo-frame--tall">
              <img id="evidencia-hw" src="./assets/img/herramientas_hardware.jpg" alt="Herramientas de Hardware" loading="lazy">
            </div>
            <figcaption>Herramientas de Hardware</figcaption>
          </figure>
          <figure class="evidence-photo-card">
            <div class="evidence-photo-frame evidence-photo-frame--tall">
              <img id="evidencia-sw" src="./assets/img/herramientas_software.jpg" alt="Herramientas de Software" loading="lazy">
            </div>
            <figcaption>Herramientas de Software</figcaption>
          </figure>
        </div>

        <h3 class="modal__label" style="margin-top: 1.75rem;">Video Explicativo de la Sesión</h3>
        <div class="video-container" style="margin-bottom: 1.5rem;">
          <a class="video-link-card" href="https://drive.google.com/file/d/1CEReVnSY6ffiAEBTWZm-j_Md-GDrkDgm/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
            <div class="video-link-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            </div>
            <div class="video-link-info">
              <span class="video-link-title">Identificación de los tipos de Memoria en un Computador</span>
              <span class="video-link-url">https://drive.google.com/file/d/1CEReVnSY6ffiAEBTWZm-j_Md-GDrkDgm/view?usp=drive_link</span>
            </div>
            <div class="video-link-arrow">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M7 7h10v10"></path>
              </svg>
            </div>
          </a>
        </div>

        <h3 class="modal__label" style="margin-top: 1.75rem;">Jerarquía del Computador</h3>
        <p style="text-align: justify; margin-bottom: 1rem; font-size: 0.9rem; line-height: 1.6;">
          A continuación se muestran las capturas detalladas correspondientes a la jerarquía del computador y la administración de los componentes evaluados:
        </p>
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <figure class="evidence-photo-card" style="width: 100%;">
            <div class="evidence-photo-frame--full">
              <img src="./assets/img/administrador_1.jpg" alt="Jerarquía del Computador - Imagen 1" loading="lazy">
            </div>
            <figcaption>Jerarquía del Computador — Vista 1</figcaption>
          </figure>
          <figure class="evidence-photo-card" style="width: 100%;">
            <div class="evidence-photo-frame--full">
              <img src="./assets/img/administrador_2.jpg" alt="Jerarquía del Computador - Imagen 2" loading="lazy">
            </div>
            <figcaption>Jerarquía del Computador — Vista 2</figcaption>
          </figure>
          <figure class="evidence-photo-card" style="width: 100%;">
            <div class="evidence-photo-frame--full">
              <img src="./assets/img/administrador_3.jpg" alt="Jerarquía del Computador - Imagen 3" loading="lazy">
            </div>
            <figcaption>Jerarquía del Computador — Vista 3</figcaption>
          </figure>
        </div>

        <h3 class="modal__label" style="margin-top: 1.75rem;">Auditoría y Análisis de la Jerarquía de Almacenamiento</h3>
        <div class="essay-container" style="text-align: justify; margin-top: 0.75rem;">
          <p><strong>• Introducción.</strong> La arquitectura de computadoras organiza el almacenamiento en niveles según velocidad, capacidad y costo. Esta auditoría evalúa dicha jerarquía en un Lenovo IdeaPad 1 14IGL7 usando el Administrador de Tareas de Windows.</p>
          <p style="margin-top: 0.75rem;"><strong>• 1. Niveles de Memoria Caché.</strong> El procesador Intel Celeron N4020 (doble núcleo) integra dos niveles de caché: L1 de 112 KB (la más rápida, dividida por núcleo) y L2 de 4,0 MB (compartida, respaldo de L1). Carece de caché L3 para reducir costos y consumo energético.</p>
          <p style="margin-top: 0.75rem;"><strong>• 2. Auditoría de la Memoria Principal (RAM).</strong> Cuenta con 4,0 GB de memoria volátil de trabajo bajo tecnología DDR4 a una velocidad de 2400 MHz.</p>
          <p style="margin-top: 0.75rem;"><strong>• 3. Clasificación del Almacenamiento Secundario.</strong> Utiliza una unidad flash integrada eMMC de 64 GB (58,2 GB útiles) soldada a la placa, detectada como tipo SD. Es más rápida que un disco duro mecánico (HDD), pero inferior en transferencia frente a un SSD NVMe.</p>
          <p style="margin-top: 0.75rem;"><strong>• 4. Análisis Crítico.</strong> Al saturarse los 4 GB de RAM por multitarea, Windows usa memoria virtual (pagefile.sys) en la unidad eMMC. Esto genera un fuerte cuello de botella, lentitud y bloqueos debido a que la eMMC tiene mucha mayor latencia y menor ancho de banda que la RAM DDR4.</p>
        </div>

        <h3 class="modal__label" style="margin-top: 1.75rem;">Reflexión de aprendizaje</h3>
        <div class="reflection">
          <p>Esta sesión me permitió comprender que la arquitectura del computador no es un conjunto de piezas aisladas, sino un sistema donde cada decisión —el zócalo, la generación del procesador, el tipo de memoria o la unidad de almacenamiento— condiciona el rendimiento y la vida útil del equipo. Comparar tres computadores reales con generaciones distintas de Core i5 me mostró cómo la litografía, el TDP y la arquitectura afectan el consumo y la eficiencia, y por qué no basta con mirar la frecuencia del reloj.</p>
          <p>También entendí el valor del mantenimiento preventivo y de documentar el hardware con evidencia: revisar temperaturas, limpiar el polvo, renovar la pasta térmica y respaldar los datos forma parte del trabajo diario de soporte. La infografía sobre computación cuántica amplió mi perspectiva: el futuro de la informática exigirá profesionales capaces de tender puentes entre el software y la realidad física de las nuevas arquitecturas.</p>
        </div>
      `,
    },
    {
      numero: "02",
      titulo: "Sesión Didáctica 2",
      eje: "Arquitectura",
      duracion: "2 horas",
      objetivo: "Comparar las especificaciones técnicas de procesadores, memoria RAM y almacenamiento entre los equipos evaluados.",
      resumen:
        "Análisis comparativo enfocado en la evolución de CPUs, tecnologías de memoria RAM y rendimiento de unidades de almacenamiento.",
      conceptos: ["CPU", "Memoria RAM", "Almacenamiento", "Rendimiento", "Arquitectura"],
      recursos: [
        {
          titulo: "Especificaciones Técnicas Intel",
          url: "https://ark.intel.com",
          tipo: "Enlace externo",
        }
      ],
      evidencia: `
        <h3 class="modal__label">Comparación de Especificaciones</h3>
        <div class="table-wrapper">
          <table class="comparison-table">
            <thead>
              <tr>
                <th>Componente / Modelo</th>
                <th>Computador 1: HP EliteDesk 800 G2 SFF</th>
                <th>Computador 2: Dell OptiPlex 7020</th>
                <th>Computador 3: Equipo Genérico (DESKTOP-3CGS3C6)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>PROCESADOR (CPU)</strong><br><small>Modelo, Arquitectura y Zócalo</small></td>
                <td>
                  • Intel® Core™ i5-6500 (6.ª Gen, Skylake, 14 nm)<br>
                  • 4 núcleos / 4 hilos • 3.20 GHz (hasta 3.60 GHz Turbo)<br>
                  • Caché: 6 MB Intel Smart Cache<br>
                  • TDP: 65 W (Alta eficiencia energética)<br>
                  • Zócalo: LGA 1151 (FCLGA1151)
                </td>
                <td>
                  • Intel® Core™ i5-4590 (4.ª Gen, Haswell, 22 nm)<br>
                  • 4 núcleos / 4 hilos • 3.30 GHz (hasta 3.70 GHz Turbo)<br>
                  • Caché: 6 MB Intel Smart Cache<br>
                  • TDP: 84 W<br>
                  • Zócalo: LGA 1150 (FCLGA1150)
                </td>
                <td>
                  • Intel® Core™ i5-2400 (2.ª Gen, Sandy Bridge, 32 nm)<br>
                  • 4 núcleos / 4 hilos • 3.10 GHz (hasta 3.40 GHz Turbo)<br>
                  • Caché: 6 MB Intel Smart Cache<br>
                  • TDP: 95 W<br>
                  • Zócalo: LGA 1155 (FCLGA1155)
                </td>
              </tr>
              <tr>
                <td><strong>MEMORIA RAM</strong><br><small>Capacidad y Tecnología</small></td>
                <td>
                  • Capacidad: 8.00 GB RAM<br>
                  • Frecuencia: 2133 MHz<br>
                  • Tipo: DDR4 (Mayor ancho de banda)<br>
                  • 7.88 GB utilizables por el sistema
                </td>
                <td>
                  • Capacidad: 16.0 GB RAM (Doble capacidad)<br>
                  • Tipo: DDR3<br>
                  • Ideal para multitarea exigente<br>
                  • 16.0 GB instalados en placa
                </td>
                <td>
                  • Capacidad: 8.00 GB RAM<br>
                  • Tipo: DDR3<br>
                  • Configuración estándar básica<br>
                  • 8.00 GB instalados
                </td>
              </tr>
              <tr>
                <td><strong>ALMACENAMIENTO</strong><br><small>Capacidad y Tipo de Unidad</small></td>
                <td>
                  • Capacidad Total: 704 GB<br>
                  • Estado: 499 GB usados de 704 GB<br>
                  • Unidad de almacenamiento principal interna<br>
                  • Capacidad consolidada
                </td>
                <td>
                  • Almacenamiento Mixto (Híbrido):<br>
                  - SSD 112 GB (addlink SATA SSD) para S.O.<br>
                  - HDD 466 GB (ST500DM002) para datos<br>
                  • Total: 578 GB (412 GB usados)<br>
                  • Gran velocidad de arranque por SSD
                </td>
                <td>
                  • No especificado en captura del sistema<br>
                  • Almacenamiento local interno<br>
                  • Sistema Operativo: Windows 10 Pro (Entorno optimizado WinterOS Rev11)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="modal__label" style="margin-top: 1.5rem;">Explicación de las diferencias encontradas</h3>
        <div class="essay-container" style="text-align: justify;">
          <ol style="padding-left: 1.25rem; margin: 0; display: flex; flex-direction: column; gap: 0.75rem;">
            <li><strong>Evolución y eficiencia de la CPU:</strong> Aunque los tres equipos pertenecen a la gama media de Intel (Core i5 de 4 núcleos y 4 hilos con 6 MB de caché), pertenecen a generaciones distintas separadas por dos años cada una:
              <ul style="list-style-type: disc; padding-left: 1.25rem; margin-top: 0.35rem;">
                <li>El <em>HP EliteDesk 800 G2</em> cuenta con el procesador más moderno (6.ª generación a 14 nm), lo que le otorga mayor eficiencia energética (TDP de 65 W) y mejor rendimiento por ciclo de reloj (IPC) frente a sus predecesores.</li>
                <li>El <em>Dell OptiPlex 7020</em> (4.ª generación, 22 nm) mantiene la frecuencia base más alta (3.30 GHz), pero requiere un mayor consumo térmico (84 W).</li>
                <li>El equipo 3 (2.ª generación, 32 nm) utiliza una litografía más antigua y menos eficiente energéticamente (TDP de 95 W) y frecuencias ligeramente menores.</li>
              </ul>
            </li>
            <li><strong>Capacidad y tecnología de Memoria RAM:</strong>
              <ul style="list-style-type: disc; padding-left: 1.25rem; margin-top: 0.35rem;">
                <li>El <em>Dell OptiPlex 7020</em> duplica la capacidad de los otros dos con 16 GB de RAM DDR3, lo que le permite manejar mejor múltiples aplicaciones abiertas simultáneamente sin saturar la memoria.</li>
                <li>El <em>HP EliteDesk 800 G2</em> tiene la mitad de capacidad (8 GB), pero utiliza una generación de memoria más rápida (DDR4 a 2133 MHz), ofreciendo mayor ancho de banda de transferencia.</li>
                <li>El equipo 3 se queda en el estándar básico de 8 GB DDR3, suficiente para tareas cotidianas ligeras pero más limitado en velocidad y capacidad frente al resto.</li>
              </ul>
            </li>
            <li><strong>Arquitectura de Almacenamiento:</strong>
              <ul style="list-style-type: disc; padding-left: 1.25rem; margin-top: 0.35rem;">
                <li>La ventaja práctica más notable está en el <em>Dell OptiPlex 7020</em>, que combina un SSD de 112 GB (para el sistema operativo y programas principales, garantizando tiempos de arranque y carga mucho más rápidos) junto con un HDD mecánico de 466 GB para guardar archivos masivos.</li>
                <li>El <em>HP EliteDesk 800 G2</em> ofrece mayor capacidad total reportada (704 GB), pero sin especificar en el panel general si se trata de una unidad mecánica o sólida, mientras que en el tercer equipo el apartado de almacenamiento no aparece desglosado en la pantalla de propiedades del sistema.</li>
              </ul>
            </li>
          </ol>
        </div>

        <h3 class="modal__label" style="margin-top: 1.75rem;">Video Explicativo de la Sesión</h3>
        <div class="video-container" style="margin-bottom: 0.5rem;">
          <a class="video-link-card" href="https://drive.google.com/file/d/1ccfB4XTppx3HNy_Je-NK7hIdyMnWp0JL/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
            <div class="video-link-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            </div>
            <div class="video-link-info">
              <span class="video-link-title">Identificación y Conexión de Dispositivos de entrada y Salida</span>
              <span class="video-link-url">https://drive.google.com/file/d/1ccfB4XTppx3HNy_Je-NK7hIdyMnWp0JL/view?usp=drive_link</span>
            </div>
            <div class="video-link-arrow">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M7 7h10v10"></path>
              </svg>
            </div>
          </a>
        </div>

        <h3 class="modal__label" style="margin-top: 1.75rem;">Reflexión de aprendizaje</h3>
        <div class="reflection">
          <p>Al comparar los tres equipos comprobé que las especificaciones deben leerse en conjunto: un procesador más moderno puede consumir menos y rendir más por ciclo de reloj, pero la experiencia real también depende de la cantidad y la tecnología de la RAM y del tipo de almacenamiento. El caso del Dell OptiPlex 7020 fue revelador: sus 16 GB de RAM y el SSD para el sistema marcan una diferencia práctica frente a equipos con más capacidad total, pero con unidades mecánicas.</p>
          <p>Esta sesión reforzó mi criterio para recomendar equipos según el uso —ofimática, multitarea o edición ligera— y para explicar a un usuario, en lenguaje claro, por qué su computador se vuelve lento. Como futura profesional de soporte técnico, aprender a traducir especificaciones en decisiones y consejos concretos es tan importante como saber desarmar el equipo.</p>
        </div>
      `,
    },
    {
      numero: "03",
      titulo: "Sesión Didáctica 3",
      eje: "Por definir",
      duracion: "Por definir",
      objetivo: "Objetivo de la Sesión Didáctica 3 (pendiente de completar).",
      resumen:
        "Contenido pendiente. Esta sesión conserva el formato interactivo para incorporar la información de la universidad cuando esté disponible.",
      conceptos: [],
      recursos: [],
      evidencia: "",
    },
    {
      numero: "04",
      titulo: "Sesión Didáctica 4",
      eje: "Por definir",
      duracion: "Por definir",
      objetivo: "Objetivo de la Sesión Didáctica 4 (pendiente de completar).",
      resumen:
        "Contenido pendiente. Esta sesión conserva el formato interactivo para incorporar la información de la universidad cuando esté disponible.",
      conceptos: [],
      recursos: [],
      evidencia: "",
    },
    {
      numero: "05",
      titulo: "Sesión Didáctica 5",
      eje: "Por definir",
      duracion: "Por definir",
      objetivo: "Objetivo de la Sesión Didáctica 5 (pendiente de completar).",
      resumen:
        "Contenido pendiente. Esta sesión conserva el formato interactivo para incorporar la información de la universidad cuando esté disponible.",
      conceptos: [],
      recursos: [],
      evidencia: "",
    },
    {
      numero: "06",
      titulo: "Evaluación Curricular",
      eje: "Evaluación",
      duracion: "Por definir",
      objetivo: "Objetivo de la Evaluación Curricular (pendiente de completar).",
      resumen:
        "Contenido pendiente. Este espacio conserva el formato interactivo para incorporar la información de la evaluación cuando esté disponible.",
      conceptos: [],
      recursos: [],
      evidencia: "",
    },
  ],

  // ------------------------------------------------------------------------
  // PROYECTOS / EVIDENCIAS (opcional)
  // Campos: titulo, descripcion, etiquetas[], enlace, imagen, anio.
  // Sección desactivada temporalmente. Descomenta este bloque (y la sección
  // equivalente en index.html) para volver a publicar las evidencias.
  // ------------------------------------------------------------------------
  /*
  proyectos: [
    {
      titulo: "Portafolio administrable",
      descripcion:
        "Este mismo sitio: contenido centralizado en un objeto de datos, tema persistente y seis sesiones navegables sin tocar el HTML.",
      etiquetas: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      enlace: "https://github.com/tu-usuario",
      imagen: "./assets/img/project-1.svg",
      anio: "2026",
    },
    {
      titulo: "Buscador de sesiones",
      descripcion:
        "Ejercicio de la sesión 04: filtrado en tiempo real, estado vacío y detalle accesible en un modal con trampa de foco.",
      etiquetas: ["DOM", "Accesibilidad", "UX"],
      enlace: "https://github.com/tu-usuario",
      imagen: "./assets/img/project-2.svg",
      anio: "2026",
    },
    {
      titulo: "Sistema de diseño mínimo",
      descripcion:
        "Tokens de color, escala tipográfica fluida y componentes resueltos en una sola hoja de estilos, sin dependencias.",
      etiquetas: ["CSS", "Design tokens", "Responsive"],
      enlace: "https://github.com/tu-usuario",
      imagen: "./assets/img/project-3.svg",
      anio: "2026",
    },
  ],
  */
};

/* ==========================================================================
   2. APLICACIÓN
   ========================================================================== */

(function () {
  "use strict";

  /* --- Referencias y utilidades ------------------------------------------ */

  const root = document.documentElement;
  const $ = (selector, scope) => (scope || document).querySelector(selector);
  const $$ = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));

  const escapeHTML = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (character) => {
      const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return entities[character];
    });

  const setText = (selector, value) => {
    const node = $(selector);
    if (node) node.textContent = value == null ? "" : String(value);
  };

  const normalize = (value) =>
    String(value == null ? "" : value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  /* --- Iconos en línea ---------------------------------------------------- */

  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05A9.4 9.4 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.7c0-1.36-.03-3.1-1.9-3.1-1.9 0-2.2 1.47-2.2 2.99V21h-4V9Z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>',
    id:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.6 16c.4-1.4 1.6-2.1 2.9-2.1s2.5.7 2.9 2.1M14 9.5h4M14 12.5h4M14 15.5h2.5"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1-1"/></svg>',
  };

  const icon = (name) => ICONS[name] || "";

  /* --- Tema claro / oscuro persistente ----------------------------------- */

  const THEME_KEY = "portafolio:tema";
  const themeToggle = $("#theme-toggle");

  const readStoredTheme = () => {
    try {
      const value = localStorage.getItem(THEME_KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch (error) {
      return null;
    }
  };

  const systemTheme = () =>
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  const applyTheme = (theme, persist) => {
    const next = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", next);

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        /* Almacenamiento bloqueado: el tema funciona solo para esta visita. */
      }
    }

    if (themeToggle) {
      const isDark = next === "dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", isDark ? "Activar tema claro" : "Activar tema oscuro");
    }

    const themeColor = $('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", next === "dark" ? "#0E1513" : "#F4F2EC");
  };

  const initTheme = () => {
    const initial = root.getAttribute("data-theme") === "dark" ? "dark" : readStoredTheme() || systemTheme();
    applyTheme(initial, false);

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
      });
    }

    if (window.matchMedia) {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const onChange = (event) => {
        if (!readStoredTheme()) applyTheme(event.matches ? "dark" : "light", false);
      };
      if (typeof media.addEventListener === "function") media.addEventListener("change", onChange);
    }
  };

  /* --- Imágenes con respaldo --------------------------------------------- */

  const FALLBACK_IMAGE = "./assets/img/placeholder.svg";

  const guardImage = (image) => {
    if (!image) return;

    const applyFallback = () => {
      if (image.dataset.fallbackApplied === "true") return;
      image.dataset.fallbackApplied = "true";
      image.src = FALLBACK_IMAGE;
    };

    image.addEventListener("error", applyFallback);
    if (image.complete && image.naturalWidth === 0) applyFallback();
  };

  /* --- Perfil ------------------------------------------------------------- */

  const renderProfile = () => {
    const profile = PORTFOLIO_DATA.perfil || {};
    const availability = profile.disponibilidad || {};
    const links = Array.isArray(profile.enlaces) ? profile.enlaces : [];

    const fullName = profile.nombre || "Portafolio";
    document.title = `${fullName} — ${profile.titulo || "Portafolio digital"}`;

    const description = $('meta[name="description"]');
    if (description && profile.bio) description.setAttribute("content", profile.bio);

    setText("#brand-name", fullName);
    setText(".brand__meta", `${profile.universidad || "Portafolio"} · Edición ${profile.edicion || ""}`.trim());
    setText("#hero-name", fullName);
    setText("#hero-role", profile.titulo);
    setText("#hero-university", profile.universidadLinea || profile.universidad);
    setText("#hero-bio", profile.bio);
    setText("#fact-location", profile.ubicacion);
    setText("#fact-university", profile.universidad);
    setText("#fact-status", availability.estadoCorto || availability.texto);
    setText("#availability", availability.texto);
    setText("#portrait-caption", profile.edicion);
    setText("#footer-name", `${fullName} · Portafolio digital`);
    setText("#footer-university", profile.universidad);

    const universityFact = $("#fact-university");
    if (universityFact && profile.universidadDetalle) {
      universityFact.setAttribute("title", profile.universidadDetalle);
    }

    const dot = $("#availability-dot");
    if (dot) dot.classList.toggle("is-inactive", availability.activo === false);

    const editionPlace = $(".hero__edition span:last-child");
    if (editionPlace) {
      const city = String(profile.ubicacion || "").split(",")[0].trim();
      editionPlace.textContent = [city, profile.edicion].filter(Boolean).join(" · ");
    }

    const photo = $("#hero-photo");
    if (photo) {
      photo.src = profile.foto || FALLBACK_IMAGE;
      photo.alt = `Retrato de ${fullName}`;
      guardImage(photo);
    }

    const contactMarkup = links
      .map((link) => {
        const isExternal = /^https?:/i.test(link.url || "");
        const newTab = isExternal
          ? ' target="_blank" rel="noopener noreferrer"'
          : "";
        const hint = isExternal ? '<span class="visually-hidden"> (abre en una pestaña nueva)</span>' : "";

        return [
          "<li>",
          `<a class="contact-row" href="${escapeHTML(link.url)}"${newTab}>`,
          '<span class="contact-row__left">',
          icon(link.icono),
          `<span>${escapeHTML(link.etiqueta)}${hint}</span>`,
          "</span>",
          '<span class="contact-row__right">',
          `<span>${escapeHTML(link.valor || "")}</span>`,
          icon("arrow"),
          "</span>",
          "</a>",
          "</li>",
        ].join("");
      })
      .join("");

    const identityRow = profile.cedula
      ? [
          "<li>",
          '<div class="contact-row contact-row--static">',
          '<span class="contact-row__left">',
          icon("id"),
          "<span>Cédula de Identidad</span>",
          "</span>",
          '<span class="contact-row__right">',
          `<span>${escapeHTML(profile.cedula)}</span>`,
          "</span>",
          "</div>",
          "</li>",
        ].join("")
      : "";

    ["#contact-links", "#contact-list"].forEach((selector) => {
      const list = $(selector);
      if (list) list.innerHTML = contactMarkup + identityRow;
    });

    const mailLink = links.find((link) => /^mailto:/i.test(link.url || ""));
    if (mailLink) {
      const address = mailLink.valor || String(mailLink.url).replace(/^mailto:/i, "");
      const heroMail = $("#hero-mail");
      const contactMail = $("#contact-mail");
      if (heroMail) heroMail.href = mailLink.url;
      if (contactMail) {
        contactMail.href = mailLink.url;
        contactMail.textContent = address;
      }
    }
  };

  /* --- Sesiones: render, filtros y búsqueda ------------------------------ */

  const sessions = Array.isArray(PORTFOLIO_DATA.sesiones) ? PORTFOLIO_DATA.sesiones : [];
  const grid = $("#sessions-grid");
  const filters = $("#session-filters");
  const searchInput = $("#session-search");
  const count = $("#results-count");
  const emptyState = $("#sessions-empty");

  const state = { query: "", eje: "todos", openIndex: null };

  const renderSessions = () => {
    if (!grid) return;

    grid.innerHTML = sessions
      .map((session, index) => {
        const concepts = Array.isArray(session.conceptos) ? session.conceptos : [];
        const searchText = normalize(
          [
            session.numero,
            session.numero ? `Sesión ${session.numero}` : "",
            session.numero ? `Sesión ${String(session.numero).replace(/^0+(?=\d)/, "")}` : "",
            session.titulo,
            session.eje,
            session.objetivo,
            session.resumen,
            ...concepts,
          ].join(" ")
        );

        const visibleConcepts = concepts.slice(0, 3);
        const remaining = concepts.length - visibleConcepts.length;

        return [
          `<article class="session-card" data-index="${index}" data-search="${escapeHTML(searchText)}">`,
          '<div class="session-card__top">',
          `<span class="session-card__num">Sesión ${escapeHTML(session.numero)}</span>`,
          `<span class="tag">${escapeHTML(session.eje || "Sesión")}</span>`,
          "</div>",
          `<h3>${escapeHTML(session.titulo)}</h3>`,
          `<p class="session-card__objective">${escapeHTML(session.objetivo)}</p>`,
          `<p class="session-card__summary">${escapeHTML(session.resumen)}</p>`,
          `<ul class="chips">${visibleConcepts
            .map((concept) => `<li>${escapeHTML(concept)}</li>`)
            .join("")}${remaining > 0 ? `<li>+${remaining}</li>` : ""}</ul>`,
          '<div class="session-card__foot">',
          `<button class="session-open" type="button" data-open-session="${index}" aria-haspopup="dialog">Abrir sesión ${icon("arrowRight")}</button>`,
          `<span class="session-card__duration">${escapeHTML(session.duracion || "")}</span>`,
          "</div>",
          "</article>",
        ].join("");
      })
      .join("");

    renderFilters();
    applyFilters();
  };

  const renderFilters = () => {
    if (!filters) return;

    const axes = Array.from(new Set(sessions.map((session) => session.eje).filter(Boolean)));
    const items = [
      { label: "Todos", value: "todos", total: sessions.length },
      ...axes.map((axis) => ({
        label: axis,
        value: axis,
        total: sessions.filter((session) => session.eje === axis).length,
      })),
    ];

    filters.innerHTML = items
      .map((item) => {
        const active = item.value === state.eje;
        return [
          `<button class="filter${active ? " is-active" : ""}" type="button"`,
          ` data-eje="${escapeHTML(item.value)}" aria-pressed="${active}">`,
          `${escapeHTML(item.label)} <span>${String(item.total).padStart(2, "0")}</span>`,
          "</button>",
        ].join("");
      })
      .join("");
  };

  const applyFilters = () => {
    if (!grid) return;

    const query = normalize(state.query).trim();
    const isFiltering = Boolean(query) || state.eje !== "todos";
    let visible = 0;

    $$(".session-card", grid).forEach((card) => {
      const index = Number(card.dataset.index);
      const session = sessions[index] || {};
      const matchesQuery = !query || (card.dataset.search || "").includes(query);
      const matchesAxis = state.eje === "todos" || session.eje === state.eje;
      const show = matchesQuery && matchesAxis;

      card.hidden = !show;
      if (show) visible += 1;
    });

    if (grid) grid.hidden = visible === 0;

    if (count) {
      if (isFiltering) {
        count.textContent = `${visible} de ${sessions.length} ${sessions.length === 1 ? "elemento" : "elementos"}`;
      } else {
        count.textContent = `${sessions.length} ${sessions.length === 1 ? "elemento" : "elementos"}`;
      }
    }

    if (emptyState) emptyState.hidden = visible !== 0;
  };

  const setAxis = (axis) => {
    state.eje = axis;
    $$(".filter", filters).forEach((button) => {
      const active = button.dataset.eje === axis;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    applyFilters();
  };

  const resetFilters = () => {
    state.query = "";
    if (searchInput) searchInput.value = "";
    setAxis("todos");
    if (searchInput) searchInput.focus();
  };

  const bindSessions = () => {
    if (filters) {
      filters.addEventListener("click", (event) => {
        const button = event.target.closest(".filter");
        if (button) setAxis(button.dataset.eje || "todos");
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        applyFilters();
      });

      searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && searchInput.value !== "") {
          event.preventDefault();
          searchInput.value = "";
          state.query = "";
          applyFilters();
        }
      });
    }

    if (grid) {
      grid.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-open-session]");
        if (trigger) openSession(Number(trigger.dataset.openSession));
      });
    }

    const resetButton = $("#sessions-reset");
    if (resetButton) resetButton.addEventListener("click", resetFilters);

    document.addEventListener("keydown", (event) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;

      const target = event.target;
      const tagName = (target.tagName || "").toLowerCase();
      const isTyping =
        tagName === "input" || tagName === "textarea" || tagName === "select" || target.isContentEditable;

      if (isTyping || !searchInput || (modal && !modal.hidden)) return;

      event.preventDefault();
      searchInput.focus();
    });
  };

  /* --- Modal de sesión ---------------------------------------------------- */

  const modal = $("#session-modal");
  let lastFocused = null;
  let closeTimer = 0;

  const fillModal = (session) => {
    if (!modal) return;

    const concepts = Array.isArray(session.conceptos) ? session.conceptos : [];
    const resources = Array.isArray(session.recursos) ? session.recursos : [];

    setText("#modal-eyebrow", `Sesión ${session.numero} / ${String(sessions.length).padStart(2, "0")} · ${session.eje || ""}`);
    setText("#modal-title", session.titulo);
    setText("#modal-objective", session.objetivo);
    setText("#modal-summary", session.resumen);
    const evidenceNode = $("#modal-evidence");
    if (evidenceNode) {
      evidenceNode.innerHTML = session.evidencia || "";
    }
    setText("#modal-duration", session.duracion || "");

    const conceptsList = $("#modal-concepts");
    if (conceptsList) {
      conceptsList.innerHTML = concepts.map((concept) => `<li>${escapeHTML(concept)}</li>`).join("");
      const section = conceptsList.closest(".modal__section");
      if (section) section.hidden = concepts.length === 0;
    }

    const resourcesList = $("#modal-resources");
    if (resourcesList) {
      resourcesList.innerHTML = resources
        .map((resource) => {
          const isExternal = /^https?:/i.test(resource.url || "");
          const newTab = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
          const hint = isExternal ? '<span class="visually-hidden"> (abre en una pestaña nueva)</span>' : "";

          return [
            "<li>",
            `<a href="${escapeHTML(resource.url)}"${newTab}>`,
            `<span class="resource__title">${icon("link")}${escapeHTML(resource.titulo)}${hint}</span>`,
            `<span class="resource__type">${escapeHTML(resource.tipo || "Recurso")}</span>`,
            "</a>",
            "</li>",
          ].join("");
        })
        .join("");

      const section = resourcesList.closest(".modal__section");
      if (section) section.hidden = resources.length === 0;
    }

    const evidence = $("#modal-evidence");
    if (evidence) {
      const block = evidence.closest(".modal__evidence");
      if (block) block.hidden = !session.evidencia;
    }
  };

  const focusableInModal = () =>
    $$(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      modal
    ).filter((element) => element.offsetParent !== null);

  const onModalKeydown = (event) => {
    if (!modal || modal.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeSession();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = focusableInModal();
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!modal.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
      return;
    }

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  function openSession(index) {
    const session = sessions[index];
    if (!session || !modal) return;

    window.clearTimeout(closeTimer);
    lastFocused = document.activeElement;
    state.openIndex = index;

    fillModal(session);

    modal.hidden = false;
    root.classList.add("modal-open");

    const panel = $(".modal__panel", modal);
    if (panel) panel.scrollTop = 0;

    window.requestAnimationFrame(() => {
      modal.classList.add("is-open");
      const closeButton = $(".modal__bar .icon-btn", modal);
      if (closeButton) closeButton.focus({ preventScroll: true });
    });

    document.addEventListener("keydown", onModalKeydown);
  }

  function closeSession() {
    if (!modal || modal.hidden) return;

    modal.classList.remove("is-open");
    root.classList.remove("modal-open");
    document.removeEventListener("keydown", onModalKeydown);
    state.openIndex = null;

    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      modal.hidden = true;
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus({ preventScroll: true });
      }
    }, 220);
  }

  const bindModal = () => {
    if (!modal) return;

    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close]")) closeSession();
    });
  };

  /* --- Proyectos ---------------------------------------------------------- */

  const renderProjects = () => {
    const projects = Array.isArray(PORTFOLIO_DATA.proyectos) ? PORTFOLIO_DATA.proyectos : [];
    const projectsGrid = $("#projects-grid");
    const projectsEmpty = $("#projects-empty");

    if (!projectsGrid) return;

    if (projects.length === 0) {
      projectsGrid.hidden = true;
      if (projectsEmpty) projectsEmpty.hidden = false;
      return;
    }

    projectsGrid.innerHTML = projects
      .map((project, index) => {
        const tags = Array.isArray(project.etiquetas) ? project.etiquetas : [];
        const hasLink = typeof project.enlace === "string" && project.enlace.trim() !== "";
        const isExternal = hasLink && /^https?:/i.test(project.enlace);
        const newTab = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        const title = escapeHTML(project.titulo);
        const titleMarkup = hasLink
          ? `<a href="${escapeHTML(project.enlace)}"${newTab}>${title}</a>`
          : title;
        const actionMarkup = hasLink
          ? `<a class="project__link" href="${escapeHTML(project.enlace)}"${newTab}>Ver proyecto ${icon("arrow")}</a>`
          : `<span class="project__link">En preparación</span>`;

        return [
          '<article class="project">',
          '<div class="project__media">',
          `<img src="${escapeHTML(project.imagen || FALLBACK_IMAGE)}" alt="${escapeHTML(project.alt || `Vista del proyecto ${project.titulo}`)}" width="800" height="500" loading="lazy" decoding="async">`,
          "</div>",
          '<div class="project__body">',
          `<span class="project__index">Proyecto ${String(index + 1).padStart(2, "0")}${
            project.anio ? ` · ${escapeHTML(project.anio)}` : ""
          }</span>`,
          `<h3>${titleMarkup}</h3>`,
          `<p>${escapeHTML(project.descripcion)}</p>`,
          `<div class="project__tags">${tags
            .map((tag) => `<span>${escapeHTML(tag)}</span>`)
            .join("")}</div>`,
          "</div>",
          actionMarkup,
          "</article>",
        ].join("");
      })
      .join("");

    $$(".project__media img", projectsGrid).forEach(guardImage);
  };

  /* --- Arranque ----------------------------------------------------------- */

  const init = () => {
    initTheme();
    renderProfile();
    renderSessions();
    bindSessions();
    bindModal();
    renderProjects();

    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
