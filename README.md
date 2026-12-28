# Fundación Por Una Sonrisa — Borrador de Modernización Web

Borrador técnico y editorial para modernizar el sitio web de **Fundación Por Una Sonrisa** (Bahía Málaga, Buenaventura · Pacífico colombiano), conservando íntegra la marca, el nombre y el logotipo oficial (sin rebranding).

- **Vista pública del borrador:** https://lorjosh.github.io/fporunasonrisa-borrador/?v=202605
- **Repositorio:** https://github.com/LorJosh/fporunasonrisa-borrador
- **Vista previa local:** ejecuta `node dev-server.mjs` dentro de esta carpeta y abre `http://localhost:4173/`.

> **Aviso:** Este repositorio es un **borrador público bloqueado a buscadores** (`noindex, nofollow`). Contiene clips provisionales de video, fichas verificables pendientes de publicación y formularios en modo vista previa con redirección a WhatsApp oficial. No publica porcentajes financieros ni equivalencias de costo sin respaldo. **No debe pasar a `fporunasonrisa.org` sin completar `PENDIENTES_FUNDACION.md` y la lista de pendientes de producción** al final de este documento.

---

## 1. Referencias estudiadas y qué se tomó de cada una

Se evaluaron **16 referentes** (13 auditados en navegador real en `360 / 375 / 768 / 1280 / 1440 px` y 3 con bloqueo anti-bot WAF/Cloudflare `403` no evadido: `un.org/es`, `azimpremjifoundation.org` y `fundacionlacaixa.org/es/`).

| Referente | LCP (ms) | CLS | Peso (KB) | Qué patrón clave se adoptó en el borrador |
| :--- | :---: | :---: | :---: | :--- |
| `fporunasonrisa.org` *(sitio actual)* | 1764 | 0.008 | 1615 | Base factual real (141 niños, 4 comunidades, 2008–2026, Fondo Común, 5 brigadas, 8/75 viviendas). Se corrigieron fallos graves: `0` H1, `21/21` imágenes sin `alt`, header de `0 px` en tablet (`768 px`), textos demo en inglés (`123 Main Street`) y `"15 años"` desactualizado. |
| `fordfoundation.org` | 1084 | 0.012 | 741 | **Mostrar primero, pedir después:** portada editorial sin formulario de donación invasivo, tipografía serif protagónica y aire visual. |
| `hhmi.org` | 684 | 0.004 | 2146 | Narrativa por capítulos y recorridos visuales interactivos en lugar de muros de párrafos. |
| `gatesfoundation.org` | 1208 | 0.111 | 11572 | Ritmo editorial limpio y jerarquía fotográfica humana (evitando su peso excesivo de `11.5 MB`). |
| `mastercardfdn.org` | 756 | 0.002 | 181 | Ligereza técnica (`~181 KB`, `0` errores) y separación clara entre historia y acción. |
| `wellcome.org` | 464 | 0.003 | 1268 | Subpáginas dedicadas de gobernanza y biblioteca documental limpia. |
| `charitywater.org` | 1644 | 0.004 | 1038 | Modelo de transparencia ("gestión voluntaria"), prueba de obra en terreno y destino claro del aporte. |
| `ikeafoundation.org/es` | 1136 | 0.000 | 294 | Estructura multipágina clara para no recargar la portada. |
| `novonordiskfonden.dk/en` | 1616 | 0.026 | 2340 | Presentación documental sobria con foco en evidencia. |
| `tatatrusts.org` | 2720 | 0.001 | 1106 | Presencia territorial estructurada por regiones/comunidades. |
| `aldeasinfantiles.org.co` | 1968 | 0.011 | 2982 | Contexto de donación recurrente y certificado tributario en Colombia. |
| `fundacionpiesdescalzos.com` | 1216 | 0.347 | 191 | Narrativa educativa local en Colombia (evitando sus `47` IDs duplicados y `CLS 0.347`). |
| `colombia.techo.org` | 2120 | 0.000 | 1501 | Flujo de viviendas y vinculación de voluntariado/empresas (evitando su overflow en tablet). |
| `icbf.gov.co` | 696 | 0.017 | 22843 | Referencia institucional pública colombiana (descartado su peso de `22.8 MB` y `65` CSS bloqueantes). |

**Patrones descartados intencionalmente:** cajas de donación sobre la portada principal, píldoras flotantes con puntos brillantes, pop-ups al entrar, traducciones parciales a medias (`ES/EN` incompleto), mapas 3D pesados y textos de relleno genéricos.

---

## 2. Evolución y resultados medidos de nuestras mejoras

| Indicador | `fporunasonrisa.org` actual | Borrador v1 (1 página) | Borrador v2–v3 (multipágina editorial) | Borrador actual v5 (móvil-first cinético) |
| :--- | :---: | :---: | :---: | :---: |
| **Arquitectura** | WordPress monolítico | 1 página larga | 3 rutas (`/`, `/transparencia`, `/sumate`) | **3 rutas con enlaces portables** (`index.html`, `transparencia.html`, `sumate.html`) |
| **Altura móvil (`375×812`)** | — *(header `0 px` en `768 px`)* | `9,618 px` (`11.8` pant.) | `7,267 px` (`8.9` pant.) | **`3,880 px` (`4.8` pantallas)** |
| **Altura PC (`1440×900`)** | Header `177 px`, `0` H1 visible | `~6,300 px` | `5,925 px` | **`4,242 px`** |
| **Palabras en portada** | Texto disperso + restos demo | `~1,100+` | `686` | **`268` palabras (`-61 %`)** |
| **Validación HTML / JS** | `4` IDs dup., `21/21` sin `alt`, `3` 404 | `64` → `0` errores | `0` errores | **`html-validate` y `node --check` Exit `0`** |
| **Errores consola / red** | `3` errores (`404`) | `0` | `0` | **`0` errores en las 3 páginas** |
| **Overflow horizontal (`360/375/768/1440`)** | Fallo tablet `768 px` | Colisión pines mapa | `0 px` | **`0 px` en todos los viewports** |
| **Imágenes estiradas / borrosas** | Varias sin dimensiones | `ayuda1.jpg` estirada + video `540p` | `0` imágenes estiradas, video `720p` | **`0` imágenes estiradas, video `1280×720` (`188–700 KB`)** |

### Mejoras clave implementadas
1. **Experiencia móvil y movimiento real:**
   - Hero inmersivo a pantalla completa tipo *Stories* (4 barras de progreso animadas arriba, gesto táctil deslizar izquierda/derecha, sonrisa del niño despejada arriba y header móvil compacto de `59 px`).
   - Decks deslizables horizontales (`4:5`) para *Programas* y *En terreno* con zoom sutil vinculado al scroll (`animation-timeline: view()` solo por compositor, respetando `prefers-reduced-motion`).
   - Comparador *Antes / Después* de *Viviendas Dignas* con barrido automático inicial al entrar en pantalla, botones táctiles rápidos y visor Lightbox nativo (`<dialog closedby="any">`).
   - Carta náutica batimétrica propia de Bahía Málaga (`3°57′N 77°19′W`) en PC y selector de las 4 comunidades sin recorte en móvil (`375 px`).
2. **Viabilidad jurídica, tributaria y operativa (Colombia / ESAL / Wompi):**
   - Calculadora sin repartos numéricos inventados: muestra el destino elegido (*Fondo Común* con sus 5 frentes, o *Vivienda #9*) y solo publicará equivalencias cuando existan costos unitarios verificados.
   - Transparencia en modo `USD`: muestra la referencia aproximada y aclara que Wompi liquida el cobro en **COP**.
   - Estimador orientativo del **25 % de descuento tributario en renta** (Art. 257 E.T., declarantes en Colombia, sujeto a vigencia RTE DIAN) y validación dinámica obligatoria de Cédula/NIT al marcar *Certificado de Donación*.
   - Autorización obligatoria **Ley 1581 de 2012** en los **3 formularios** (`Apadrinar`, `Voluntariado Médico`, `Alianzas`), política expresa de **cancelación de recurrencia mensual** (sin permanencia, aviso con 3 días hábiles) y dosier empresarial imprimible (`@media print`).
   - Cero formularios "muertos": en modo borrador estático, tras validar datos entregan enlace directo al WhatsApp oficial de la Fundación.

### Iteración v6 (auditoría de diseño y conversión)

- **Hero orientado a acción:** H1 fijo (*«Ningún niño de Bahía Málaga come solo.»*) para no mutar el encabezado principal; la línea de apoyo rota con las escenas. CTA primario `Apadrinar ahora` y `Ver documental` como acción secundaria; el CTA de navegación pasa de `Súmate` a `Apadrinar`.
- **Respaldo visible antes de pedir:** franja `ESAL · RTE DIAN · Certificado Art. 257 E.T. · Gestión 100 % voluntaria` bajo las cifras de impacto.
- **Programas con un solo marcado:** tarjetas deslizables (cuadrícula 2×2 en tablet) en pantallas pequeñas e índice editorial interactivo `01–04` con imagen fija en escritorio; los cuatro frentes tienen CTA y un único origen de contenido.
- **Viviendas Dignas con siguiente hito:** meta `8/75` visible y banda de la Vivienda #9 con enlace directo a Súmate (`?destino=vivienda`).
- **Calculadora de impacto en portada:** Fondo Común / Vivienda #9, montos de `$50.000` a `$500.000`; precarga monto y destino en `/sumate` mediante `?monto=...&destino=...`.
- **En terreno:** flechas clicables en móvil; en escritorio las tres piezas se muestran en cuadrícula, sin carrusel.
- **Accesibilidad:** texto único `Pausar movimiento`; pines decorativos del mapa fuera del árbol accesible (`aria-hidden`, `tabindex="-1"`) y botones de comunidad con `aria-pressed`; `html-validate` y `node --check` en Exit `0`.
- **Activos locales:** imágenes propias en `assets/images/` (~960 KB) para eliminar la dependencia de WordPress y reducir peticiones externas.
- **Límites que siguen abiertos:** el pago Wompi no está conectado (los formularios derivan a WhatsApp), los porcentajes son orientativos, no hay PDFs ESAL públicos, equipo nominal ni crónicas largas, y no se ejecutó Lighthouse externo ni prueba con lector de pantalla real.

### Iteración v7 (rework editorial y trazabilidad)

- **Sistema visual editorial (`editorial.css`, cargada después de `styles.css`):** tres roles tipográficos (serif Newsreader para titulares y citas, sans Plus Jakarta Sans para cuerpo/UI, mono IBM Plex Mono para coordenadas, fechas y numeración), titulares con `clamp()` y `tabular-nums`, divisores *hairline*, esquinas de 0–4 px, superficies alternadas papel cálido / tinta profunda y una sola curva de movimiento (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Portada en 10 capítulos:** hero full-bleed oscuro con titular fijo, CTA dual y micro-franja ESAL/RTE DIAN/Art. 257 E.T.; manifiesto 2008 + Fondo Común + cifras `141 / 4 / 18 / 100 %`; línea de tiempo `2008 → 2016 → 2021 → 2026 → Meta 75`; programas `01–04` con índice y vista fija en escritorio (deck deslizable en móvil); Viviendas `08 / 75` con comparador Antes/Mitad/Después/Ampliar y registro explorable de 75 hogares (`#9` como meta activa, entregadas sin ficha inventada); pausa de cita y dos crónicas reales en preparación; atlas de 4 comunidades; collage asimétrico *En terreno*; calculadora dual *Personas / Empresas · RSE*; cierre y footer alineados.
- **Calculadora sin cifras inventadas:** montos `$50.000` a `$200.000`, `$500.000` como aporte extendido y campo *Otro valor* (50.000–500.000, paso 10.000). En *Personas* muestra Fondo Común (5 frentes) o Vivienda #9; en *Empresas* muestra Certificado de Donación DIAN (Art. 257 E.T.) y enlace a `sumate.html?perfil=empresa`. `aria-live="polite"` en resultado y cambio de perfil; el objeto `COSTOS_UNITARIOS` queda vacío hasta recibir costos reales.
- **`sumate.html`:** mismo sistema visual; lee `?monto=`, `?destino=` y `?perfil=empresa`; pestañas con `role="group"` + `aria-pressed`; conserva el flujo honesto a WhatsApp y no simula pasarela Wompi.
- **`transparencia.html`:** portal institucional con índice lateral fijo (horizontal en móvil) y estado activo por `IntersectionObserver`; cuatro módulos (Fondo Común, alianzas y gobernanza, documentación pública, datos y cancelación). Los documentos sin PDF se etiquetan como *Disponible bajo solicitud oficial* o *Pendiente de publicación*; no hay barras porcentuales ni cifras sin auditar.
- **Accesibilidad:** `html-validate`, `node --check app.js` y `git diff --check` en Exit `0`; modales `<dialog>` nativos con cierre por `Escape` y retorno de foco al botón que los abrió (probado con teclado real en el visor documental y el lightbox); `Pausar movimiento` manual pausa el video del hero y desactiva animaciones; `Alto contraste` cambia a papel blanco, tinta negra y bordes negros; contraste AA calculado para los pares de texto principales (mínimo 5.59:1 en `#B81D2B` sobre papel).
- **`PENDIENTES_FUNDACION.md`:** inventario de las 14 imágenes locales con resolución medida, uso actual y recomendación HD; costos unitarios requeridos para activar equivalencias; datos legales, PDFs, fichas de viviendas 1–8 y crónicas pendientes.
- **Límites reales de esta iteración:** sin commit, push ni despliegue; sin Lighthouse externo, axe-core completo, lector de pantalla real ni dispositivos físicos; Wompi sigue sin conectar; las cifras de avance y documentos faltantes dependen de la Fundación.

### Iteración v8 (rework visual 85/10/5 y nivelación de subpáginas)

- **Nuevo sistema visual `85/10/5` en `styles.css` (reescrito):** lienzo neutro `#F4F4F2`, tarjetas blancas con borde `1px solid rgba(17,18,20,0.09)`, tinta carbón `#111214`, secundarios `#4B4F56` y un solo acento terracota `#C43E2B`. Se retiró la paleta marino/crema/oro, la serif Newsreader, las cursivas doradas y el glassmorphism. Tipografía Plus Jakarta Sans (display y UI) + IBM Plex Mono (coordenadas, fechas, numeración y duración), con la última palabra del titular en acento.
- **Portada en 10 capítulos:** hero split sin texto sobre rostros; bento de 6 métricas; manifiesto 2008 + Fondo Común + fotografía de voluntariado; línea de tiempo `2008 → 2016 → 2021 → 2022 (Miramar) → 2026 → Meta 75`; programas `01–04` como índice interactivo con vista fija; Viviendas con contador partido `08 / 75`, comparador **honesto “Antes / En obra”** (no existe foto de vivienda terminada) y registro de 75 hogares; pausa editorial con cita y dos crónicas en preparación; atlas oscuro de 4 comunidades; collage asimétrico *En terreno*; configurador en 2 columnas con foto viva, slider y tabla alineada; FAQ en acordeón; footer negro sólido.
- **Cabecera y pie idénticos en las 3 páginas:** `Programas · Viviendas · Bahía Málaga · En terreno · Transparencia`, botón `Apadrinar` y opciones de lectura (`Texto grande`, `Alto contraste`, `Pausar movimiento`).
- **`sumate.html` y `transparencia.html` niveladas:** `editorial.css` reescrito para las subpáginas; 4 tarjetas de ruta, hub con pestañas, foto viva según destino, formularios conservados y flujo honesto (Wompi en integración; el aporte se coordina por WhatsApp). Transparencia mantiene el índice lateral fijo y 4 módulos.
- **Correcciones visuales:** rostros del hero sin superposición, foto de vivienda de madera etiquetada como “casa a reemplazar” (no como vivienda terminada), desglose de calculadora alineado etiqueta/valor, sin bloques oscuros en conflicto antes del atlas y collage asimétrico en *En terreno*.
- **`PENDIENTES_FUNDACION.md`:** inventario actualizado con el uso real de cada imagen y el faltante de una foto HD de vivienda terminada para completar el comparador.
- **Una curva de movimiento** (`cubic-bezier(0.22, 1, 0.36, 1)`), soporte de `prefers-reduced-motion` y botón `Pausar movimiento`. Sin commit, push ni despliegue en esta iteración.

---

## 3. Lo que falta para pasar a producción (pendientes críticos)

Este borrador resuelve el diseño, la estructura multipágina y el frontend base, pero **todavía falta trabajo sustancial en 5 frentes antes de publicarlo en `fporunasonrisa.org`**:

### A. Material audiovisual y editorial real de la Fundación *(impacto visual #1)*
- [ ] **Videos reales grabados en Bahía Málaga:** reemplazar los 4 clips provisionales (`assets/videos/clip-*.webm/.mp4` y `hero-bahia-malaga.*`) por grabaciones reales en movimiento (`1080p` para PC y `720p < 1.5 MB` para móvil), con subtítulos `.vtt` reales y póster `.webp` optimizado.
- [ ] **Fotografías originales en alta resolución (`>= 1600 px`):** sustituir las imágenes actuales tomadas del WordPress anterior (`519–1000 px`), con encuadres cuidados para comedores, brigadas, aulas y entregas de viviendas.
- [ ] **Equipo voluntario real en `/transparencia`:** incluir nombres, roles y retratos autorizados de parte de los +12 voluntarios y confirmar permisos de uso de marca/logos de aliados (Armada Nacional, Secretaría de Salud, clínicas).
- [ ] **Testimonios reales y autorización de imagen de menores:** recopilar citas textuales o audio-testimonios cortos (20–40 s) con autorización escrita firmada por padres/acudientes y política formal de protección infantil.

### B. Documentación legal, contable y tributaria ESAL
- [ ] **Publicar datos institucionales oficiales:** incorporar el **NIT oficial**, correo corporativo propio (ej. `contacto@fporunasonrisa.org`), teléfono oficial y dirección/ciudad de notificación en el footer y en `/transparencia`.
- [ ] **Publicar porcentajes de distribución solo con cierre contable certificado:** hoy la web no muestra porcentajes por frente para no inventar cifras; se incorporarán cuando existan los Estados Financieros certificados por contador/revisor fiscal.
- [ ] **Adjuntar los PDFs públicos ESAL reales:** subir y enlazar en `transparencia.html` el Certificado de Existencia vigente, RUT actualizado (RTE DIAN Casilla 53 Código 04), Estados Financieros e Informe de Gestión Anual.
- [ ] **Revisión legal final de Habeas Data y Términos:** validar con asesor jurídico/contador el texto completo de Política de Tratamiento de Datos (Ley 1581 / Decreto 1377), política de reversión/retracto y tiempos de emisión del Certificado Art. 257 E.T.

### C. Pasarela de pagos Wompi y backend real *(hoy todo corre sin servidor)*
- [ ] **Vinculación comercial ESAL en Wompi (`comercios.wompi.co`):** aprobar cuenta comercio con documentos ESAL, certificación bancaria de la Fundación y cumplimiento del sitio web.
- [ ] **Backend seguro (Cloudflare Workers / Firebase Functions / Node):** guardar `WOMPI_PRIVATE_KEY`, `WOMPI_INTEGRITY_SECRET` y `WOMPI_EVENTS_SECRET` únicamente en variables de entorno (nunca en el frontend).
- [ ] **Endpoint de firma de integridad SHA-256 (`POST /api/firmar-donacion`) + Widget Wompi:** integrar `https://checkout.wompi.co/widget.js` para donación única real (PSE, Nequi, Daviplata, Botón Bancolombia, tarjetas).
- [ ] **Webhook HTTPS verificado e idempotente (`POST /api/wompi-webhook`):** validar firma criptográfica de Wompi, guardar transacciones en base de datos, enviar recibo automático por correo y generar cola/exportación para emitir Certificados de Donación.
- [ ] **Débito automático mensual real (Apadrinamiento):** implementar tokenización de fuentes de pago (`POST /v1/payment_sources` con tarjeta/Nequi/Daviplata + cobros recurrentes + flujo real de pausa/cancelación), o integrar una herramienta especializada para ONG en Colombia (ej. Donar Online) para evitar mantenimiento manual de tarjetas vencidas.
- [ ] **Backend real para Voluntariado Médico y Alianzas:** conectar `#volunteerForm` y `#corpForm` a correo institucional / CRM / base de datos con protección antispam (ej. Cloudflare Turnstile) y correos transaccionales (SPF/DKIM/DMARC).

### D. Infraestructura, dominio definitivo, SEO y pruebas reales
- [ ] **Despliegue definitivo en `fporunasonrisa.org`:** migrar a hosting estático + backend (ej. Cloudflare Pages + Workers) con HTTPS, caché controlada y cabeceras de seguridad (`CSP`, `HSTS`, `X-Content-Type-Options`).
- [ ] **Activar indexación en producción:** retirar `<meta name="robots" content="noindex, nofollow">` de las 3 páginas HTML, crear `robots.txt` y `sitemap.xml`, y configurar URLs limpias (`/transparencia`, `/sumate`) sin `.html`.
- [ ] **Redirecciones `301` desde el WordPress actual:** redirigir `/apadrinamiento/`, `/mision-medica/`, `/viviendas-dignas/` y rutas antiguas para no romper enlaces compartidos ni perder posicionamiento en Google.
- [ ] **Pruebas en dispositivos físicos y auditoría externa:** probar en celulares reales Android y iPhone (Safari iOS y Chrome Android) sobre red móvil 4G real, ejecutar **PageSpeed Insights / Lighthouse** externo y pruebas con lector de pantalla (NVDA / VoiceOver).
- [ ] **Analítica y monitoreo:** configurar analítica respetuosa de privacidad (ej. Cloudflare Web Analytics o Plausible/GA4 con consentimiento) y alertas de disponibilidad.

### E. Mejoras recomendadas para una segunda fase
- [ ] **Versión completa en inglés (`/en/`) + recaudo internacional real en USD:** solo cuando el contenido en español esté 100 % cerrado, evaluando PayPal/Stripe/GlobalGiving para donantes en EE. UU. y Europa.
- [ ] **Fichas verificables de las 8 viviendas entregadas:** el registro `08 / 75` ya existe y muestra *Ficha verificable pendiente de publicación*; falta cargar por casa año, comunidad y evidencia para enlazarlas, y definir un mecanismo simple (`JSON` o CMS ligero) para avances trimestrales sin editar HTML.
- [ ] **Limpieza de repositorio temporal:** eliminar o pasar a privado `LorJosh/fporunasonrisa-borrador` cuando el dominio definitivo esté en producción.
