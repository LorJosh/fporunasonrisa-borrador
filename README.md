# Fundación Por Una Sonrisa — Borrador de Modernización Web

Borrador técnico y editorial para modernizar el sitio web de **Fundación Por Una Sonrisa** (Bahía Málaga, Buenaventura · Pacífico colombiano), conservando íntegra la marca, el nombre y el logotipo oficial (sin rebranding).

- **Vista pública del borrador:** https://lorjosh.github.io/fporunasonrisa-borrador/?v=202605
- **Repositorio:** https://github.com/LorJosh/fporunasonrisa-borrador
- **Vista previa local:** ejecuta `node dev-server.mjs` dentro de esta carpeta y abre `http://localhost:4173/`.

> **Aviso:** Este repositorio es un **borrador público bloqueado a buscadores** (`noindex, nofollow`). Contiene clips provisionales de video, porcentajes orientativos y formularios en modo vista previa con redirección a WhatsApp oficial. **No debe pasar a `fporunasonrisa.org` sin completar la lista de pendientes de producción** al final de este documento.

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
   - Eliminación de doble conteo en la calculadora de donación (reparto proporcional exacto del `100 %` del monto o asignación puntual a *Vivienda #9* / *Próxima Brigada Médica*).
   - Transparencia en modo `USD`: muestra la referencia aproximada y aclara que Wompi liquida el cobro en **COP**.
   - Estimador orientativo del **25 % de descuento tributario en renta** (Art. 257 E.T., declarantes en Colombia, sujeto a vigencia RTE DIAN) y validación dinámica obligatoria de Cédula/NIT al marcar *Certificado de Donación*.
   - Autorización obligatoria **Ley 1581 de 2012** en los **3 formularios** (`Apadrinar`, `Voluntariado Médico`, `Alianzas`), política expresa de **cancelación de recurrencia mensual** (sin permanencia, aviso con 3 días hábiles) y dosier empresarial imprimible (`@media print`).
   - Cero formularios "muertos": en modo borrador estático, tras validar datos entregan enlace directo al WhatsApp oficial de la Fundación.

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
- [ ] **Reemplazar porcentajes orientativos por cifras contables auditadas:** las barras `45 / 20 / 15 / 12 / 8 %` en `transparencia.html` son referenciales; deben actualizarse con los Estados Financieros reales certificados por contador/revisor fiscal.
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
- [ ] **Bitácora auditable de las 8 viviendas entregadas:** ficha individual por casa (año, comunidad, antes/después) y mecanismo simple (`JSON` o CMS ligero) para que el equipo voluntario publique avances trimestrales sin editar HTML.
- [ ] **Limpieza de repositorio temporal:** eliminar o pasar a privado `LorJosh/fporunasonrisa-borrador` cuando el dominio definitivo esté en producción.
